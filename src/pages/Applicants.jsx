import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { useParams } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
  Divider,
} from "@mui/material";

export default function Applicants() {
  const { jobId } = useParams();
  const [applicants, setApplicants] = useState([]);
  const [jobTitle, setJobTitle] = useState("");

  // 🔹 Fetch applicants for the given job
  const fetchApplicants = async () => {
    try {
      const res = await axiosInstance.get(`/applications/job/${jobId}/applicants`);
      setApplicants(res.data);
    } catch (err) {
      console.error("Error fetching applicants:", err);
    }
  };

  // 🔹 Fetch job details (to display job title)
  const fetchJobDetails = async () => {
    try {
      const res = await axiosInstance.get(`/jobs/${jobId}`);
      setJobTitle(res.data.title || "Job Details");
    } catch (err) {
      console.error("Error fetching job details:", err);
      setJobTitle("Job Details");
    }
  };

  // 🔹 Update application status
  const updateStatus = async (applicationId, status) => {
    try {
      await axiosInstance.put(`/applications/update_status/${applicationId}`, { status });
      fetchApplicants(); // refresh list after update
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  useEffect(() => {
    fetchApplicants();
    fetchJobDetails();
  }, [jobId]);

  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
        Applicants for "{jobTitle}"
      </Typography>

      {applicants.length === 0 ? (
        <Typography variant="body1" color="text.secondary">
          No applicants yet for this job.
        </Typography>
      ) : (
        <Stack spacing={2}>
          {applicants.map((app, index) => (
            <Card
              key={app.id || index}
              sx={{
                p: 2,
                borderRadius: 2,
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                transition: "0.2s",
                "&:hover": { boxShadow: "0 4px 12px rgba(0,0,0,0.15)" },
              }}
            >
              <CardContent>
                <Typography variant="h6">{app.applicant_name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {app.email}
                </Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  <strong>Status:</strong> {app.status}
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => updateStatus(app.id, "shortlisted")}
                  >
                    Shortlist
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    onClick={() => updateStatus(app.id, "rejected")}
                  >
                    Reject
                  </Button>
                  <Button
                    size="small"
                    variant="contained"
                    onClick={() =>
                      window.open(
                        `http://localhost:8000/applications/resume/${app.applicant_id}`,
                        "_blank"
                      )
                    }
                  >
                    View Resume
                  </Button>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
    </Box>
  );
}
