import { Link, useNavigate } from "react-router-dom";
import { PenLine, LogOut, UserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand"><span className="brand-mark">i.</span> inkspace</Link>
        <nav>
          <Link to="/">Explore</Link>
          {user ? (
            <>
              <Link to="/dashboard">My writing</Link>
              <Link to="/create" className="nav-write"><PenLine size={16} /> Write</Link>
              <span className="nav-user"><UserRound size={16} /> {user.name}</span>
              <button className="icon-button" onClick={handleLogout} title="Log out"><LogOut size={18} /></button>
            </>
          ) : (
            <>
              <Link to="/login">Log in</Link>
              <Link to="/register" className="nav-join">Get started</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}