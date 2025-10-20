import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { Box, Typography, Button, CircularProgress } from "@mui/material";

export default function JobDetails() {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.get(`/jobs/${jobId}`);
        setJob(res.data);
      } catch (err) {
        console.error("Error fetching job:", err);
        setError("Failed to load job.");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [jobId]);

  if (loading) return <CircularProgress sx={{ m: 4 }} />;
  if (error) return <Typography color="error">{error}</Typography>;
  if (!job) return <Typography>No job found.</Typography>;

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4">{job.title}</Typography>
      <Typography variant="subtitle1" color="text.secondary">
        {job.company} • {job.location}
      </Typography>
      <Typography sx={{ mt: 2 }}>{job.description}</Typography>
      <Button sx={{ mt: 2 }} variant="contained" onClick={() => navigate("/jobs")}>
        Back to Jobs
      </Button>
    </Box>
  );
}
