import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email);

    const lastRoute = localStorage.getItem("lastRoute");
    navigate(lastRoute && lastRoute !== "/login" ? lastRoute : "/intro");
    localStorage.removeItem("lastRoute");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Enter Username"
        onChange={(e) => setEmail(e.target.value)}
      />
      <button>Login</button>
    </form>
  );
};

export default Login;
