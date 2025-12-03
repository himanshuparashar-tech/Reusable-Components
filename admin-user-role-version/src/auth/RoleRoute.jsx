import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const RoleRoute = ({ allowedRole, children }) => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  return user.role === allowedRole
    ? children
    : <Navigate to="/intro" replace />;
};

export default RoleRoute;
