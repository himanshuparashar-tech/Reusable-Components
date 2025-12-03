import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import Header from "../components/Header";
import Login from "../pages/Login";
import SidebarLayout from "./SidebarLayout";

const AppLayout = () => {
  const { user } = useAuth();

  return (
    <>
      {user && <Header />}

      <Routes>
        <Route path="/login" element={user ? <Navigate to="/intro" replace /> : <Login />} />
        <Route path="/" element={<Navigate to="/intro" replace />} />

        {user ? (
          <Route path="/*" element={<SidebarLayout />} />
        ) : (
          <Route path="/*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
    </>
  );
};

export default AppLayout;
