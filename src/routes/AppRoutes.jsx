import { Routes, Route, useParams } from "react-router-dom";
import { StudentProvider } from "../context/StudentContext"

import Preview from "../pages/Preview";
import Verify from "../pages/Verify";
import ProjectDetail from "../pages/ProjectDetail";
import AdminBulkQR from "../pages/AdminBulkQR";

function PreviewWithProvider() {
  const { token } = useParams();
  return (
    <StudentProvider token={token}>
      <Preview />
    </StudentProvider>
  );
}

function VerifyWithProvider() {
  const { token } = useParams();
  return (
    <StudentProvider token={token}>
      <Verify />
    </StudentProvider>
  );
}

function ProjectWithProvider() {
  const { token } = useParams();
  return (
    <StudentProvider token={token}>
      <ProjectDetail />
    </StudentProvider>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AdminBulkQR />} />

      <Route path="/preview/:token" element={<PreviewWithProvider />} />

      <Route path="/verify/:token" element={<VerifyWithProvider />} />

      <Route
        path="/verify/:token/project/:id"
        element={<ProjectWithProvider />}
      />
    </Routes>
  );
}
