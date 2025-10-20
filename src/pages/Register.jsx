import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { useAuth } from "../context/AuthContext";
import {
  Box,
  TextField,
  Button,
  MenuItem,
  Typography,
} from "@mui/material";

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "applicant", // default
    bio: "",
    resume: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "resume") {
      setForm((prev) => ({ ...prev, resume: files[0] }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("email", form.email);
    formData.append("password", form.password);
    formData.append("role", form.role);

    if (form.role === "applicant") {
      formData.append("bio", form.bio);
      if (form.resume) formData.append("resume", form.resume);
    }

    try {
      await axiosInstance.post("/users/register", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      // Auto login after registration
      await login(form.email, form.password);
      navigate("/dashboard");
    } catch (err) {
      console.error("Registration failed:", err);
      alert("Registration failed. Check console for details.");
    }
  };

  return (
    <Box sx={{ maxWidth: 500, mx: "auto", mt: 6 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>Register</Typography>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <TextField
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          fullWidth
          required
          sx={{ mb: 2 }}
        />
        <TextField
          label="Email"
          name="email"
          value={form.email}
          onChange={handleChange}
          type="email"
          fullWidth
          required
          sx={{ mb: 2 }}
        />
        <TextField
          label="Password"
          name="password"
          value={form.password}
          onChange={handleChange}
          type="password"
          fullWidth
          required
          sx={{ mb: 2 }}
        />
        <TextField
          select
          label="Role"
          name="role"
          value={form.role}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 2 }}
        >
          <MenuItem value="applicant">Applicant</MenuItem>
          <MenuItem value="employer">Employer</MenuItem>
        </TextField>

        {form.role === "applicant" && (
          <>
            <TextField
              label="Bio / Skills"
              name="bio"
              value={form.bio}
              onChange={handleChange}
              fullWidth
              multiline
              rows={3}
              sx={{ mb: 2 }}
            />
            <Button variant="outlined" component="label" sx={{ mb: 2 }}>
              Upload Resume
              <input
                type="file"
                name="resume"
                hidden
                onChange={handleChange}
              />
            </Button>
            {form.resume && <Typography>{form.resume.name}</Typography>}
          </>
        )}

        <Button type="submit" variant="contained" fullWidth>
          Register
        </Button>
      </form>
    </Box>
  );
}
