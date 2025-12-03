import { useAuth } from "../auth/AuthContext";
import { Link } from "react-router-dom";
import LogoutButton from "./LogoutButton";

const Header = () => {
  const { user } = useAuth();

  return (
    <header style={{ padding: "10px", background: "#222", color: "#fff" }}>
      <span>Welcome {user.name}</span>
      <nav style={{ marginLeft: "20px" }}>
        <Link to="/intro">Home</Link> |{" "}
        <Link to="/projects">Projects</Link> |{" "}
        <LogoutButton />
      </nav>
    </header>
  );
};

export default Header;
