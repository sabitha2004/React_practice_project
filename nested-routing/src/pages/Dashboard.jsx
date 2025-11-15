import { Outlet } from "react-router-dom";

function Dashboard() {
  return (
    <div className="container mt-4">
      <h2>Dashboard Layout</h2>
      <p>This is the parent route. Below is the child route content:</p>
      <Outlet />
    </div>
  );
}

export default Dashboard;
