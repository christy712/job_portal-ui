import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { Box, Typography, Button, Card, CardContent, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();

  const fetchJobs = async () => {
    try {
      const res = await axiosInstance.get("/jobs/");

      // parse user from localStorage
      const storedUser = JSON.parse(localStorage.getItem("user"));

      // filter only jobs posted by this employer
      const employerJobs = res.data.filter(job => job.posted_by === storedUser.email);
      setJobs(employerJobs);
    } catch (err) {
      console.error(err);
    }
  };


  useEffect(() => {
    fetchJobs();
  }, []);

  const handleClose = async (jobId) => {
    await axiosInstance.put(`/jobs/close/${jobId}`);
    fetchJobs();
  };

  const handleDelete = async (jobId) => {
    await axiosInstance.delete(`/jobs/${jobId}`);
    fetchJobs();
  };

  return (
    <Box sx={{ padding: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Typography variant="h4">My Jobs</Typography>
        <Button variant="contained" onClick={() => navigate("/post-job")}>Post New Job</Button>
      </Box>

      <Grid container spacing={2}>
        {jobs.map(job => (
          <Grid item xs={12} md={6} key={job.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{job.title}</Typography>
                <Typography variant="body2">{job.company} - {job.location}</Typography>
                <Typography variant="body2">Status: {job.status}</Typography>
                <Box sx={{ mt: 1, display: "flex", gap: 1 }}>
                  <Button size="small" variant="outlined" onClick={() => handleClose(job.id)}>Close</Button>
                  <Button size="small" variant="outlined" color="error" onClick={() => handleDelete(job.id)}>Delete</Button>
                  <Button size="small" variant="contained" onClick={() => navigate(`/job/${job.id}/applicants`)}>View Applicants</Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
