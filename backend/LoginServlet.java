import java.io.*;
import java.sql.*;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import jakarta.servlet.annotation.*;

@WebServlet("/login")
public class LoginServlet extends HttpServlet {
  protected void doPost(HttpServletRequest req, HttpServletResponse res)
      throws ServletException, IOException {

    String email = req.getParameter("email");
    String role = req.getParameter("role");
    String name = email.split("@")[0]; // Mock name from email

    int userId = 1; // Fallback

    try (Connection conn = DBUtil.getConnection()) {
      // Check if user exists
      PreparedStatement ps = conn.prepareStatement("SELECT id, role FROM users WHERE email = ?");
      ps.setString(1, email);
      ResultSet rs = ps.executeQuery();

      if (rs.next()) {
        userId = rs.getInt("id");
        role = rs.getString("role"); // Override with actual role from DB
      } else {
        // Create user
        PreparedStatement insertPs = conn.prepareStatement("INSERT INTO users (name, email, role) VALUES (?, ?, ?)",
            Statement.RETURN_GENERATED_KEYS);
        insertPs.setString(1, name);
        insertPs.setString(2, email);
        insertPs.setString(3, role != null ? role.toLowerCase() : "student");
        insertPs.executeUpdate();
        ResultSet keys = insertPs.getGeneratedKeys();
        if (keys.next())
          userId = keys.getInt(1);
      }

      HttpSession session = req.getSession();
      session.setAttribute("userId", userId);
      session.setAttribute("userEmail", email);
      session.setAttribute("userRole", role);

      if ("admin".equalsIgnoreCase(role)) {
        res.sendRedirect("admin-dashboard.html");
      } else if ("counselor".equalsIgnoreCase(role)) {
        res.sendRedirect("counselor-dashboard.html");
      } else {
        res.sendRedirect("dashboard.html");
      }

    } catch (SQLException e) {
      res.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
      res.getWriter().write("Database Error: " + e.getMessage());
    }
  }
}
