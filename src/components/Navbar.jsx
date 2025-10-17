import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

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
      {/* Left side — brand logo */}
      <Link to="/" style={{ textDecoration: "none", color: "white" }}>
        <h2 style={{ margin: 0 }}>JobPortal</h2>
      </Link>

      {/* Middle — nav links */}
      <div style={{ display: "flex", gap: "1.5rem" }}>
        {user && user.role === "applicant" && (
          <>
            <Link to="/jobs" style={linkStyle}>Jobs</Link>
            <Link to="/applications" style={linkStyle}>My Applications</Link>
          </>
        )}
        {user && user.role === "employer" && (
          <>
            <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
            <Link to="/post-job" style={linkStyle}>Post a Job</Link>
          </>
        )}
      </div>

      {/* Right side — auth buttons */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        {user ? (
          <>
            <span>👤 {user.name}</span>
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
    </nav>
  );
}

const linkStyle = {
  textDecoration: "none",
  color: "white",
  fontWeight: "500",
};
