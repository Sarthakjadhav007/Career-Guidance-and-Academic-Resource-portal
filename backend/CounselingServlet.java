import java.io.*;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import jakarta.servlet.annotation.*;

@WebServlet("/counseling")
public class CounselingServlet extends HttpServlet {
  protected void doPost(HttpServletRequest req, HttpServletResponse res)
      throws IOException {

    String name = req.getParameter("name");
    String interest = req.getParameter("interest");

    res.getWriter().println("Counseling request submitted successfully");
  }
}
