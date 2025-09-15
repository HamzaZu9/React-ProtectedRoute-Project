import "./Header.css";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../AuthContext";

export default function Header() {
    const { token, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <header className="header">
            <nav>
                <Link to="/">Home</Link>
                <Link to="/users">Users</Link>
                <Link to="/add-user">Add User</Link>

                {token ? (
                    <button className="logout-btn" onClick={handleLogout}>
                        Logout
                    </button>
                ) : (
                    <Link to="/login">Login</Link>
                )}
            </nav>
        </header>
    );
}
