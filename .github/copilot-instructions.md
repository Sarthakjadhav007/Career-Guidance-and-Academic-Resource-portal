# Career Guidance Portal - AI Coding Agent Instructions

## Project Overview
A full-stack web application providing career guidance and academic resources for students. Role-based access (Student, Counselor, Admin) with Firebase authentication frontend and Java Servlet backend connected to MySQL database.

## Architecture & Data Flow

### Frontend (HTML/CSS/JS)
- **Firebase Authentication**: Client-side auth via `frontend/js/firebase.js` (CDN-based, not node_modules)
- **Pages**: `index.html` (landing), `login.html` (auth), `dashboard.html` (student), `career.html`, `counseling.html`, `pyq.html`
- **Critical**: Password hashing/validation happens on backend, NOT frontend
- **Main Logic**: `frontend/js/main.js` handles logout via `signOut()` from Firebase SDK

### Backend (Java Servlets)
- **Framework**: Java Servlets deployed on Apache Tomcat
- **Endpoints**: 
  - `POST /login` → Redirects based on role (admin/counselor/student)
  - `GET /career` → Returns career list HTML
  - `POST /counseling` → Stores counseling requests
  - `GET /pyq` → Returns question papers list HTML
- **Pattern**: Each servlet uses `@WebServlet` annotation; no database integration yet (hardcoded responses)
- **Critical Gap**: LoginServlet doesn't validate credentials against database—add MySQL verification before production

### Database (MySQL)
- **Schema** in `database/database.sql`:
  - `students`: id, name, email, password
  - `question_papers`: id, department, semester, file_url
  - `counseling_requests`: id, student_name, interest, status

## Key Patterns & Conventions

### Role-Based Redirects
- LoginServlet checks `req.getParameter("role")` and redirects to role-specific dashboards
- **Expected dashboards**: `admin-dashboard.html`, `counselor-dashboard.html`, `dashboard.html` (these don't exist yet—create if extending)

### Frontend-Backend Communication
- Frontend submits forms to servlet endpoints: `<form action="/login" method="post">`
- Servlets respond with HTML strings (no JSON API yet)
- Firebase handles auth separately from backend servlets

### Firebase Integration
- Config hardcoded in `firebase.js` (exposed—consider environment variables later)
- Only used for logout; login flows through LoginServlet form submission
- **Import style**: ES6 modules with CDN imports, not bundled

## Development Workflow

### Running the Application
1. **Frontend**: Open `frontend/index.html` with VS Code Live Server
2. **Backend**: Deploy `backend/*.java` to Tomcat (compile with `javac`, package as WAR)
3. **Database**: Import `database/database.sql` into MySQL via CLI or GUI tool

### Adding New Endpoints
1. Create servlet in `backend/` with `@WebServlet("/path")` annotation
2. Extract parameters via `req.getParameter()`
3. Add database operations using MySQL JDBC connection
4. Update frontend forms to POST/GET to new endpoint

### Common Issues
- **CORS**: Frontend (localhost:port) and backend (Tomcat) are separate—ensure CORS headers if API returns JSON
- **JDBC Missing**: Servlets need MySQL JDBC driver JAR in Tomcat lib/ directory
- **No ORM**: Raw SQL/JDBC expected; no Hibernate or JPA currently

## Important Conventions

### Naming
- Servlet classes: PascalCase ending in `Servlet` (e.g., `LoginServlet`)
- HTML files: kebab-case with descriptive names
- Tables: plural, lowercase

### Security Concerns
- **Passwords**: Stored as plaintext in database—upgrade to bcrypt/hashing
- **Firebase Config**: Exposed in source—move to `.env` or backend property file
- **SQL Injection**: Use prepared statements instead of `req.getParameter()` concatenation

### Dependencies
- `firebase@^12.8.0` (from package.json)—for frontend auth
- MySQL JDBC driver (not yet in package.json—add as backend dependency)
- Apache Tomcat (server, not listed in package.json)

## Files to Modify When Extending

| Task | Files |
|------|-------|
| Add authentication logic | `backend/LoginServlet.java`, `database/database.sql` |
| New role/feature pages | `frontend/*.html`, `backend/NewFeatureServlet.java` |
| Career/PYQ content | `backend/CareerServlet.java`, `backend/PYQServlet.java`, `database/database.sql` |
| Styling | `frontend/css/style.css` |

## Testing Approach
- No automated test framework currently
- **Manual**: Open pages in browser, test form submissions to servlets
- **Database**: Verify inserts/queries in MySQL CLI

---

**Last Updated**: February 2026
