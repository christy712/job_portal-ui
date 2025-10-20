import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const linkStyle = {
    textDecoration: "none",
    color: "white",
    fontWeight: "500",
  };

  // Hide nav links and logout on login/register/home pages
  const hideNav = ["/login", "/register", "/"].includes(location.pathname);

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        background: "#0A66C2",
        color: "#fff",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <Link to="/" style={linkStyle}>
        <h2 style={{ margin: 0 }}>JobPortal</h2>
      </Link>

      {!hideNav && (
        <div style={{ display: "flex", gap: "1.5rem" }}>
          <Link to="/jobs" style={linkStyle}>Jobs</Link>
          {user?.role === "employer" && (
            <Link to="/post-job" style={linkStyle}>Post a Job</Link>
          )}
          {user?.role === "applicant" && (
            <Link to="/my-applications" style={linkStyle}>My Applications</Link>
          )}
        </div>
      )}

      {!hideNav && (
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          {user ? (
            <>
             

              {user && (
  <Link to="/profile" style={{ color: "white" }}>
    👤 {user.name}
  </Link>
)}
              <button
                onClick={handleLogout}
                style={{
                  background: "white",
                  color: "#0A66C2",
                  border: "none",
                  borderRadius: "5px",
                  padding: "6px 12px",
                  cursor: "pointer",
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={linkStyle}>Login</Link>
              <Link to="/register" style={linkStyle}>Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
