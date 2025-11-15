import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
   <div className="container">
      <h1>Home Page</h1>
      <button onClick={() => navigate("/dashboard")}>Go to Dashboard</button>
      <button onClick={() => navigate("/profile/Sabitha")}>
        Go to Profile
      </button>
    </div>
  );
}

export default Home;
