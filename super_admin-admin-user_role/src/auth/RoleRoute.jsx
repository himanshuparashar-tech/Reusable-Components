import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const power = {
  user: 1,
  admin: 2,
  superadmin: 3,
};

const RoleRoute = ({ allowedRole, children }) => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  return power[user.role] >= power[allowedRole]
    ? children
    : <Navigate to="/intro" replace />;
};

export default RoleRoute;
