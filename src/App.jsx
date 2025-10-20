import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Jobs from "./pages/Jobs";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import JobForm from "./pages/JobForm";
import Applicants from "./pages/Applicants";
import ProtectedRoute from "./components/ProtectedRoute";
import JobsList from "./pages/JobsList";
import MyApplications from "./pages/MyApplications"; 
import JobDetails from "./pages/JobDetails";
import Home from "./pages/Home";
import Profile from "./pages/Profile";





function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/applications" element={<Applications />} /> */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/post-job" element={<ProtectedRoute><JobForm /></ProtectedRoute>} />
        <Route path="/job/:jobId/applicants" element={<ProtectedRoute><Applicants /></ProtectedRoute>} />
        <Route path="/jobs" element={<ProtectedRoute><JobsList /></ProtectedRoute>} />
        <Route path="/my-applications" element={<MyApplications />} />
         <Route path="/jobs/:jobId" element={<ProtectedRoute><JobDetails /></ProtectedRoute>} />
         <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

      </Routes>
    </>
  );
}

export default App;
