import { Routes, Route } from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import StudentLayout from "./pages/student/Layout";
import AdminDashboard from "./pages/admin/Dashboard";
import TeacherDashboard from "./pages/teacher/Dashboard";
import ParentDashboard from "./pages/parent/Dashboard";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AuthPage />} />
      <Route path="/dashboard" element={<StudentLayout />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/teacher" element={<TeacherDashboard />} />
      <Route path="/parent" element={<ParentDashboard />} />
    </Routes>
  );
}
