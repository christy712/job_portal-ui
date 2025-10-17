import { useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { Box, TextField, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function JobForm() {
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    description: ""
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post("/jobs/", form);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box sx={{ padding: 4, maxWidth: 600, mx: "auto" }}>
      <Typography variant="h5" sx={{ mb: 2 }}>Post a New Job</Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Job Title"
          fullWidth
          required
          sx={{ mb: 2 }}
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <TextField
          label="Company"
          fullWidth
          required
          sx={{ mb: 2 }}
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
        />
        <TextField
          label="Location"
          fullWidth
          required
          sx={{ mb: 2 }}
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />
        <TextField
          label="Description"
          fullWidth
          required
          multiline
          rows={4}
          sx={{ mb: 2 }}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <Button type="submit" variant="contained">Post Job</Button>
      </form>
    </Box>
  );
}
