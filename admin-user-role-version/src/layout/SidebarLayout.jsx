import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "../auth/ProtectedRoute";
import RoleRoute from "../auth/RoleRoute";

import Intro from "../pages/Intro";
import Projects from "../pages/Projects";
import AdminDashboard from "../pages/AdminDashboard";
import UserDashboard from "../pages/UserDashboard";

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

      {/* ✅ USER DASHBOARD */}
      <Route
        path="user"
        element={
          <RoleRoute allowedRole="user">
            <UserDashboard />
          </RoleRoute>
        }
      />

      {/* ✅ ADMIN DASHBOARD */}
      <Route
        path="admin"
        element={
          <RoleRoute allowedRole="admin">
            <AdminDashboard />
          </RoleRoute>
        }
      />

      {/* ✅ WRONG URL REDIRECT */}
      <Route path="*" element={<Navigate to="/intro" replace />} />
    </Routes>
  );
};

export default SidebarLayout;
