import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import RoleRoute from "../auth/RoleRoute";
import ProtectedRoute from "../auth/ProtectedRoute";

import Intro from "../pages/Intro";
import UserDashboard from "../pages/UserDashboard";
import AdminDashboard from "../pages/AdminDashboard";
import SuperAdminDashboard from "../pages/SuperAdminDashboard";

const SidebarLayout = () => {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />

      <main style={{ flex: 1, padding: 20 }}>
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
            path="user"
            element={
              <RoleRoute allowedRole="user">
                <UserDashboard />
              </RoleRoute>
            }
          />

          <Route
            path="admin"
            element={
              <RoleRoute allowedRole="admin">
                <AdminDashboard />
              </RoleRoute>
            }
          />

          <Route
            path="superadmin"
            element={
              <RoleRoute allowedRole="superadmin">
                <SuperAdminDashboard />
              </RoleRoute>
            }
          />

          {/* ✅ Wrong URL → Intro */}
          <Route path="*" element={<Navigate to="/intro" replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default SidebarLayout;
