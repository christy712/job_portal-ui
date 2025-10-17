import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/client";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "applicant",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/users/register", form);
      setSuccess("Account created successfully!");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      console.error(err);
      setError("Registration failed. Please try again.");
    }
  };

  return (
    <div style={container}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2>Create an Account</h2>

        <input
          type="text"
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        <div style={{ marginTop: "0.5rem" }}>
          <label style={{ marginRight: "1rem" }}>
            <input
              type="radio"
              name="role"
              value="applicant"
              checked={form.role === "applicant"}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            />
            Applicant
          </label>
          <label>
            <input
              type="radio"
              name="role"
              value="employer"
              checked={form.role === "employer"}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            />
            Employer
          </label>
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}

        <button type="submit" style={buttonStyle}>Register</button>
        <p style={{ textAlign: "center" }}>
          Already have an account? <a href="/login">Login</a>
        </p>
      </form>
    </div>
  );
}

// 💅 Inline Styles
const container = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  background: "#f3f2ef",
};

const formStyle = {
  width: "320px",
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
  background: "#fff",
  padding: "2rem",
  borderRadius: "8px",
  boxShadow: "0 0 10px rgba(0,0,0,0.1)",
};

const buttonStyle = {
  background: "#0A66C2",
  color: "white",
  border: "none",
  borderRadius: "4px",
  padding: "10px",
  cursor: "pointer",
};
