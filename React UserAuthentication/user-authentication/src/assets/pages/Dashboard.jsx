import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const auth = useAuth();

  const location = useLocation();

  console.log(location);

  const handleLogout = () => {
    auth.logout();
  };

  return (
    <div className="page">
      <h1>Dashboard</h1>

      <span>
        Welcome {auth.user}
      </span>

      <br />
      <br />

      <button onClick={handleLogout}>
        Sign Out
      </button>
    </div>
  );
}

export default Dashboard;