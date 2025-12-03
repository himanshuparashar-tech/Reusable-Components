import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [role, setRole] = useState("user");

  const handleSubmit = (e) => {
    e.preventDefault();

    login(email, role); // ✅ ROLE PASSED

    const lastRoute = localStorage.getItem("lastRoute");
    navigate(lastRoute && lastRoute !== "/login" ? lastRoute : "/intro");
    localStorage.removeItem("lastRoute");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Enter Username"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>

      <button>Login</button>
    </form>
  );
};

export default Login;
