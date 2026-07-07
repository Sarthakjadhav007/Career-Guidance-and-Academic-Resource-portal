import java.io.*;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import jakarta.servlet.annotation.*;

@WebServlet("/career")
public class CareerServlet extends HttpServlet {
  protected void doGet(HttpServletRequest req, HttpServletResponse res)
      throws IOException {

    res.setContentType("text/html");
    PrintWriter out = res.getWriter();

    out.println("<h2>Career List Loaded Successfully</h2>");
  }
}
