import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "../auth/ProtectedRoute";
import Intro from "../pages/Intro";
import Projects from "../pages/Projects";

const SidebarLayout = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/intro" replace />} />

      <Route
        path="intro"
        element={
          <ProtectedRoute>
            <Intro />
          </ProtectedRoute>
        }
      />

      <Route
        path="projects"
        element={
          <ProtectedRoute>
            <Projects />
          </ProtectedRoute>
        }
      />

      {/* ✅ Wrong URL Redirect */}
      <Route path="*" element={<Navigate to="/intro" replace />} />
    </Routes>
  );
};

export default SidebarLayout;
