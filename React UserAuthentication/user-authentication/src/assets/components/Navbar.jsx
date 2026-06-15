import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
  Home,
  LogIn,
  LogOut,
  LayoutDashboard,
  User,
} from "lucide-react";

function Navbar() {
  const auth = useAuth();

  const handleLogout = () => {
    auth.logout();
  };

  return (
    <div className="navbar">
      <div>
        <Link to="/">Auth Demo</Link>
      </div>

      <div className="nav-links">
        <Link to="/">
          <Home size={18} />
          Home
        </Link>

        {auth.user ? (
          <>
            <Link to="/dashboard">
              <LayoutDashboard size={18} />
              Dashboard
            </Link>

            <span>
              <User size={18} />
              {auth.user}
            </span>

            <button onClick={handleLogout}>
              <LogOut size={18} />
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">
            <LogIn size={18} />
            Login
          </Link>
        )}
      </div>
    </div>
  );
}

export default Navbar;