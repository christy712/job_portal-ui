import { useState, useEffect } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Stack,
} from "@mui/material";
import { useAuth } from "../context/AuthContext";
import axiosInstance from "../api/axiosInstance";

export default function Profile() {
  const { user, setUser } = useAuth(); // make sure AuthContext has setUser
  const [form, setForm] = useState({
    name: "",
    bio: "",
    resume: null,
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        bio: user.bio || "",
        resume: null,
      });
    }
  }, [user]);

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
    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("name", form.name);
      if (user.role === "applicant") {
        formData.append("bio", form.bio);
        if (form.resume) formData.append("resume", form.resume);
      }

      const res = await axiosInstance.put("/users/update_profile", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage("Profile updated successfully");

      // Update AuthContext and localStorage
      const updatedUser = {
        ...user,
        name: res.data.name,
        bio: res.data.bio,
        resume_path: res.data.resume_path,
      };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
    } catch (err) {
      console.error(err);
      setMessage("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 4, maxWidth: 600, mx: "auto" }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Edit Profile
      </Typography>

      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          {/* Name */}
          <TextField
            label="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            fullWidth
          />

          {/* Bio & Resume only for applicants */}
          {user.role === "applicant" && (
            <>
              <TextField
                label="Bio / Skills"
                name="bio"
                value={form.bio}
                onChange={handleChange}
                fullWidth
                multiline
                rows={3}
              />

              <Button variant="outlined" component="label">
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

          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? "Updating..." : "Update Profile"}
          </Button>
          {message && (
            <Typography color={message.includes("success") ? "green" : "error"}>
              {message}
            </Typography>
          )}
        </Stack>
      </form>
    </Box>
  );
}
