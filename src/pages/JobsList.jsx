import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { Box, Card, CardContent, Typography, Button, Grid } from "@mui/material";

export default function JobsList() {
  const [jobs, setJobs] = useState([]);

  const fetchJobs = async () => {
    try {
      const res = await axiosInstance.get("/jobs/");
      setJobs(res.data); // all jobs visible to applicants
    } catch (err) {
      console.error(err);
    }
  };

  const applyJob = async (jobId) => {
    try {
       const res =await axiosInstance.post("/applications/apply", { job_id: jobId });
      alert(res.data.message);
    } catch (err) {
      console.error(err);
      alert("Application failed.");
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>Available Jobs</Typography>
      <Grid container spacing={2}>
        {jobs.map(job => (
          <Grid item xs={12} md={6} key={job.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{job.title}</Typography>
                <Typography variant="body2">{job.company} - {job.location}</Typography>
                <Typography variant="body2">{job.description}</Typography>
                <Button sx={{ mt: 1 }} variant="contained" onClick={() => applyJob(job.id)}>Apply</Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
