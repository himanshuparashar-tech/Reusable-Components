import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Login from "../pages/Login";

const AppLayout = ({ ProtectedApp }) => {
  const { user } = useAuth();

  return (
    <>
      {user && <Header />}

      <Routes>
        <Route
          path="/login"
          element={user ? <Navigate to="/intro" replace /> : <Login />}
        />

        <Route path="/" element={<Navigate to="/intro" replace />} />

        {user ? (
          <Route path="/*" element={<ProtectedApp />} />
        ) : (
          <Route path="/*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>

      {user && <Footer />}
    </>
  );
};

export default AppLayout;
