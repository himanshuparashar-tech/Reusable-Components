import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import LogoutButton from "./LogoutButton";

const Header = () => {
  const { user } = useAuth();

  return (
    <header style={{ background: "#111", color: "#fff", padding: 12 }}>
      <span>{user.name} ({user.role})</span>

      <nav style={{ marginLeft: 20 }}>
        <Link to="/intro">Home</Link> |{" "}
        <Link to="/user">User</Link> |{" "}

        {(user.role === "admin" || user.role === "superadmin") && (
          <Link to="/admin">Admin</Link>
        )} |{" "}

        {user.role === "superadmin" && (
          <Link to="/superadmin">Super Admin</Link>
        )} |{" "}

        <LogoutButton />
      </nav>
    </header>
  );
};

export default Header;
