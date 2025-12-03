import { useAuth } from "../auth/AuthContext";
import { Link } from "react-router-dom";
import LogoutButton from "./LogoutButton";

const Header = () => {
  const { user } = useAuth();

  return (
    <header style={{ background: "#111", color: "#fff", padding: 10 }}>
      <span>
        {user.name} ({user.role})
      </span>

      <nav style={{ marginLeft: 20 }}>
        <Link to="/intro">Home</Link> | 
        <Link to="/projects">Projects</Link> | 
        {user.role === "admin" && <Link to="/admin">Admin</Link>} | 
        <LogoutButton />
      </nav>
    </header>
  );
};

export default Header;
