import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Stack,
  Divider,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Helper to get userId from localStorage
  const getUserId = () => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
      return storedUser?.id;
    } catch {
      return null;
    }
  };

  const fetchApplications = async () => {
    // const userId = getUserId();
    // if (!userId) {
    //   setError("User not logged in");
    //   setLoading(false);
    //   return;
    // }

    try {
      setLoading(true);
     // console.log("Fetching applications for userId:", userId);
      const res = await axiosInstance.get(`/applications/user/list`);
      setApplications(res.data || []);
    } catch (err) {
      console.error("Error fetching applications:", err);
      setError("Could not load applications.");
    } finally {
      setLoading(false);
    }
  };

  const handleWithdraw = async (applicationId) => {
    if (!window.confirm("Withdraw this application?")) return;
    try {
      await axiosInstance.delete(`/applications/${applicationId}`);
      fetchApplications(); // refresh
    } catch (err) {
      console.error("Error withdrawing application:", err);
      alert("Failed to withdraw application");
    }
  };

  const statusColor = (status = "") => {
    const s = status.toLowerCase();
    if (s.includes("shortlist")) return "success";
    if (s.includes("reject")) return "error";
    if (s.includes("review")) return "warning";
    return "default";
  };

  useEffect(() => {
    fetchApplications(); // always call once on mount
  }, []);

  // --- Render ---
  if (loading)
    return (
      <Box sx={{ p: 4 }}>
        <Typography>Loading applications...</Typography>
      </Box>
    );

  if (error)
    return (
      <Box sx={{ p: 4 }}>
        <Typography color="error">{error}</Typography>
      </Box>
    );

  if (applications.length === 0)
    return (
      <Box sx={{ p: 4, textAlign: "center" }}>
        <Typography variant="body1">
          You haven’t applied to any jobs yet.
        </Typography>
        <Button
          variant="contained"
          sx={{ mt: 2 }}
          onClick={() => navigate("/jobs")}
        >
          Browse Jobs
        </Button>
      </Box>
    );

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        My Applications
      </Typography>

      <Stack spacing={2}>
        {applications.map((app) => (
          <Card
            key={app.id || `${app.id}-${app.user_id}`}
            sx={{ p: 2, borderRadius: 3 }}
          >
            <CardContent>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                {/* Left: Job details */}
                <Box sx={{ flex: 1 }}>
                  <Typography
                    variant="h6"
                    sx={{ cursor: "pointer" }}
                    onClick={() => navigate(`/jobs/${app.id}`)}
                  >
                    {app.title || `Job #${app.id}`}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {app.company || app.company_name || "Company"}{" "}
                    {app.location ? `• ${app.location}` : ""}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Applied on:{" "}
                    {app.applied_at
                      ? new Date(app.applied_at).toLocaleDateString()
                      : "—"}
                  </Typography>
                </Box>

                {/* Right: Status & Actions */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    gap: 1,
                  }}
                >
                  <Chip label={app.status || "Applied"} color={statusColor(app.status)} />
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => navigate(`/jobs/${app.id}`)}
                  >
                    View Job
                  </Button>
                  {/* <Button
                    size="small"
                    variant="contained"
                    color="error"
                    onClick={() => handleWithdraw(app.id)}
                  >
                    Withdraw
                  </Button> */}
                </Box>
              </Box>

              {app.recruiter_note && (
                <>
                  <Divider sx={{ my: 1 }} />
                  <Typography variant="body2" color="text.secondary">
                    Note: {app.recruiter_note}
                  </Typography>
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
