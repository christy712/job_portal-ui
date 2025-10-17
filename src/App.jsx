import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Jobs from "./pages/Jobs";
// import Applications from "./pages/Applications";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import JobForm from "./pages/JobForm";
import Applicants from "./pages/Applicants";
import ProtectedRoute from "./components/ProtectedRoute";
import JobsList from "./pages/JobsList";


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/applications" element={<Applications />} /> */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/post-job" element={<ProtectedRoute><JobForm /></ProtectedRoute>} />
        <Route path="/job/:jobId/applicants" element={<ProtectedRoute><Applicants /></ProtectedRoute>} />
        <Route path="/jobs" element={<ProtectedRoute><JobsList /></ProtectedRoute>} />
      </Routes>
    </>
  );
}

export default App;
