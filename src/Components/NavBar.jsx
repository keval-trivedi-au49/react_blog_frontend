import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const NavBar = () => {
  const navigate = useNavigate();
  const { logOut } = useAuth();

  const logout = () => {
    logOut();
    navigate("/");
  };

  return (
    <nav className="app-nav">
      <div className="app-nav__brand">
        <span className="app-nav__kicker">Content Studio</span>
        <h2>Blog App</h2>
      </div>

      <div className="app-nav__links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/profile">Profile</Link>
        <button className="nav-logout" onClick={logout}>Logout</button>
      </div>
    </nav>
  );
};
