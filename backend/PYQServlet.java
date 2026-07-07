import java.io.*;
import java.sql.*;
import java.util.*;
import java.nio.file.*;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import jakarta.servlet.annotation.*;

@WebServlet("/pyq")
@MultipartConfig(fileSizeThreshold = 1024 * 1024 * 1, // 1 MB
    maxFileSize = 1024 * 1024 * 10, // 10 MB
    maxRequestSize = 1024 * 1024 * 15 // 15 MB
)
public class PYQServlet extends HttpServlet {

  private static final String UPLOAD_DIR = "uploads";

  @Override
  protected void doGet(HttpServletRequest req, HttpServletResponse res)
      throws ServletException, IOException {
    res.setContentType("application/json");
    res.setCharacterEncoding("UTF-8");
    PrintWriter out = res.getWriter();

    List<Map<String, Object>> papers = new ArrayList<>();

    try (Connection conn = DBUtil.getConnection();
        PreparedStatement ps = conn.prepareStatement("SELECT * FROM question_papers ORDER BY created_at DESC");
        ResultSet rs = ps.executeQuery()) {

      while (rs.next()) {
        Map<String, Object> paper = new HashMap<>();
        paper.put("id", rs.getInt("id"));
        paper.put("branch", rs.getString("branch"));
        paper.put("year", rs.getInt("year"));
        paper.put("semester", rs.getInt("semester"));
        paper.put("academicYear", rs.getString("academic_year"));
        paper.put("subject", rs.getString("subject"));
        paper.put("fileUrl", rs.getString("file_url"));
        paper.put("uploaderId", rs.getInt("uploader_id"));
        paper.put("createdAt", rs.getTimestamp("created_at").toString());
        papers.add(paper);
      }

      StringBuilder json = new StringBuilder("[");
      for (int i = 0; i < papers.size(); i++) {
        Map<String, Object> p = papers.get(i);
        json.append("{")
            .append("\"id\":").append(p.get("id")).append(",")
            .append("\"branch\":\"").append(escape(p.get("branch"))).append("\",")
            .append("\"year\":").append(p.get("year")).append(",")
            .append("\"semester\":").append(p.get("semester")).append(",")
            .append("\"academicWeight\":\"").append(escape(p.get("academicYear"))).append("\",")
            .append("\"subject\":\"").append(escape(p.get("subject"))).append("\",")
            .append("\"uploaderId\":").append(p.get("uploaderId")).append(",")
            .append("\"createdAt\":\"").append(escape(p.get("createdAt"))).append("\",")
            .append("\"fileUrl\":\"").append(escape(p.get("fileUrl"))).append("\"")
            .append("}");
        if (i < papers.size() - 1)
          json.append(",");
      }
      json.append("]");
      out.print(json.toString());

    } catch (Exception e) {
      res.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
      out.print("{\"error\":\"" + escape(e.getMessage()) + "\"}");
    }
  }

  // Simple JSON string escape helper
  private String escape(Object value) {
    if (value == null)
      return "N/A";
    return value.toString().replace("\\", "\\\\").replace("\"", "\\\"");
  }

  @Override
  protected void doPost(HttpServletRequest req, HttpServletResponse res)
      throws ServletException, IOException {

    HttpSession session = req.getSession(false);
    if (session == null || session.getAttribute("userId") == null) {
      res.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
      res.getWriter().write("Please login first");
      return;
    }

    int userId = (int) session.getAttribute("userId");
    String subject = req.getParameter("subject");
    String branch = req.getParameter("branch");
    String year = req.getParameter("year");
    String semester = req.getParameter("semester");
    String academicYear = req.getParameter("academicYear");
    String firebaseUrl = req.getParameter("firebaseUrl");
    String action = req.getParameter("action");
    String paperId = req.getParameter("id");
    String userRole = (String) session.getAttribute("userRole");

    try (Connection conn = DBUtil.getConnection()) {
      if ("delete".equals(action) && paperId != null) {
        // Admin or Owner check
        String deleteSql = "DELETE FROM question_papers WHERE id = ?";
        if (!"admin".equalsIgnoreCase(userRole)) {
            deleteSql += " AND uploader_id = ?";
        }
        
        try (PreparedStatement delPs = conn.prepareStatement(deleteSql)) {
            delPs.setInt(1, Integer.parseInt(paperId));
            if (!"admin".equalsIgnoreCase(userRole)) {
                delPs.setInt(2, userId);
            }
            int affected = delPs.executeUpdate();
            if (affected > 0) {
                res.setStatus(HttpServletResponse.SC_OK);
                res.getWriter().write("Deleted successfully");
            } else {
                res.setStatus(HttpServletResponse.SC_FORBIDDEN);
                res.getWriter().write("Not authorized or not found");
            }
        }
        return;
      }

      conn.setAutoCommit(false);

      try {
        String finalFileUrl = "";

        if (firebaseUrl != null && !firebaseUrl.isEmpty()) {
          // Case 1: File already uploaded to Firebase Storage on frontend
          finalFileUrl = firebaseUrl;
        } else {
          // Case 2: Fallback to local storage if no Firebase URL provided
          String applicationPath = req.getServletContext().getRealPath("");
          String uploadFilePath = applicationPath + File.separator + UPLOAD_DIR;
          File uploadDir = new File(uploadFilePath);
          if (!uploadDir.exists())
            uploadDir.mkdirs();

          for (Part part : req.getParts()) {
            String fileName = getFileName(part);
            if (fileName != null && !fileName.isEmpty()) {
              String finalFileName = System.currentTimeMillis() + "_" + fileName;
              Path filePath = Paths.get(uploadFilePath, finalFileName);
              try (InputStream input = part.getInputStream()) {
                Files.copy(input, filePath, StandardCopyOption.REPLACE_EXISTING);
              }
              finalFileUrl = UPLOAD_DIR + "/" + finalFileName;
              break; // Only handle one file per request for now
            }
          }
        }

        if (!finalFileUrl.isEmpty()) {
          // Save Metadata to DB
          String sql = "INSERT INTO question_papers (branch, year, semester, academic_year, subject, file_url, uploader_id) VALUES (?, ?, ?, ?, ?, ?, ?)";
          try (PreparedStatement PaperPs = conn.prepareStatement(sql)) {
            PaperPs.setString(1, branch);
            PaperPs.setInt(2, Integer.parseInt(year));
            PaperPs.setInt(3, Integer.parseInt(semester));
            PaperPs.setString(4, academicYear);
            PaperPs.setString(5, subject);
            PaperPs.setString(6, finalFileUrl);
            PaperPs.setInt(7, userId);
            PaperPs.executeUpdate();
          }

          // Reward User: Add 50 coins and increment upload count
          PreparedStatement RewardPs = conn
              .prepareStatement("UPDATE users SET coins = coins + 50, upload_count = upload_count + 1 WHERE id = ?");
          RewardPs.setInt(1, userId);
          RewardPs.executeUpdate();

          conn.commit();
          res.setStatus(HttpServletResponse.SC_OK);
          res.getWriter().write("Paper uploaded and coins rewarded!");
        } else {
          throw new Error("No file or URL provided");
        }

      } catch (Exception e) {
        conn.rollback();
        throw e;
      }

    } catch (Exception e) {
      res.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
      res.getWriter().write("Upload failed: " + e.getMessage());
    }
  }

  private String getFileName(Part part) {
    String contentDisp = part.getHeader("content-disposition");
    String[] tokens = contentDisp.split(";");
    for (String token : tokens) {
      if (token.trim().startsWith("filename")) {
        return token.substring(token.indexOf("=") + 2, token.length() - 1);
      }
    }
    return null;
  }
}
