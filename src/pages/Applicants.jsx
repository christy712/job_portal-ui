import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { useParams } from "react-router-dom";
import { Box, Card, CardContent, Typography, Button } from "@mui/material";

export default function Applicants() {
  const { jobId } = useParams();
  const [applicants, setApplicants] = useState([]);

  const fetchApplicants = async () => {
    try {
      const res = await axiosInstance.get(`/applications/job/${jobId}/applicants`);
      setApplicants(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const updateStatus = async (id, status) => {
    await axiosInstance.put(`/applications/update_status/${id}`, { status });
    fetchApplicants();
  };

  useEffect(() => {
    fetchApplicants();
  }, [jobId]);

  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>Applicants</Typography>
      {applicants.map(app => (
        <Card key={app.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">{app.applicant_name}</Typography>
            <Typography variant="body2">{app.email}</Typography>
            <Typography variant="body2">Status: {app.status}</Typography>
            <Box sx={{ mt: 1, display: "flex", gap: 1 }}>
              <Button size="small" variant="outlined" onClick={() => updateStatus(app.id, "shortlisted")}>Shortlist</Button>
              <Button size="small" variant="outlined" color="error" onClick={() => updateStatus(app.id, "rejected")}>Reject</Button>
              <Button size="small" variant="contained" onClick={() => window.open(`/applications/resume/${app.applicant_id}`)}>View Resume</Button>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
