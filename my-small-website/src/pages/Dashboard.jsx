import { useLocation, useNavigate } from "react-router-dom";

function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate(); 

  return (
    <div className="container">
      <h1>Dashboard Page</h1>
      <p>Current Path: <b>{location.pathname}</b></p>
      <button onClick={() => navigate("/profile/Sabitha")}>
        Go to Profile
      </button>
    </div>
  );
}

export default Dashboard;
