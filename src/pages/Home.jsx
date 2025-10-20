import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Grid,
  CircularProgress,
} from "@mui/material";

export default function Home() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get("/jobs");
      setJobs(res.data || []);
    } catch (err) {
      console.error("Error fetching jobs:", err);
      setError("Could not load jobs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <Box sx={{ padding: 4 }}>
      {/* Hero section */}
      <Box
        sx={{
          textAlign: "center",
          py: 8,
          background: "linear-gradient(90deg, #0A66C2 0%, #0073b1 100%)",
          color: "#fff",
          borderRadius: 2,
          mb: 6,
        }}
      >
        <Typography variant="h2" sx={{ mb: 2 }}>
          Welcome to JobPortal
        </Typography>
        <Typography variant="h5" sx={{ mb: 4 }}>
          Browse top jobs in your field and get hired
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
          <Button
            variant="contained"
            color="secondary"
            onClick={() => navigate("/login")}
          >
            Login
          </Button>
          <Button
            variant="outlined"
            color="inherit"
            onClick={() => navigate("/register")}
            sx={{ borderColor: "#fff", color: "#fff" }}
          >
            Register
          </Button>
        </Box>
      </Box>

      {/* Job listings */}
      <Typography variant="h4" sx={{ mb: 3 }}>
        Latest Jobs
      </Typography>

      {loading ? (
        <CircularProgress />
      ) : error ? (
        <Typography color="error">{error}</Typography>
      ) : jobs.length === 0 ? (
        <Typography>No jobs available right now.</Typography>
      ) : (
        <Grid container spacing={2}>
          {jobs.map((job) => (
            <Grid item xs={12} md={6} lg={4} key={job.id}>
              <Card sx={{ borderRadius: 3, cursor: "default" }}>
                <CardContent>
                  <Typography variant="h6">{job.title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {job.company} {job.location ? `• ${job.location}` : ""}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Posted on:{" "}
                    {job.posted_at
                      ? new Date(job.posted_at).toLocaleDateString()
                      : "—"}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
