import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { sidebarMenu } from "../config/sidebarMenu";
import { rolePower } from "../utils/rolePower";

const Sidebar = () => {
    const { user } = useAuth();
    const location = useLocation();

    return (
        <aside style={{ width: 240, background: "#111", color: "#fff", padding: 12 }}>
            <h3 style={{ marginBottom: 20 }}>Dashboard</h3>

            {sidebarMenu
                .filter(item => rolePower[user.role] >= rolePower[item.minRole])
                .map(item => (
                    <Link
                        key={item.path}
                        to={item.path}
                        style={{
                            display: "block",
                            padding: "10px 12px",
                            marginBottom: 6,
                            borderRadius: 6,
                            background:
                                location.pathname === item.path ? "#444" : "transparent",
                            color: "#fff",
                            textDecoration: "none",
                        }}
                    >
                        {item.label}
                    </Link>
                ))}
        </aside>
    );
};

export default Sidebar;
