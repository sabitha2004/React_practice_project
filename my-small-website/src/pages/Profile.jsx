import { useParams } from "react-router-dom";

function Profile() {
  const { username } = useParams();

  return (
    <div className="container">
      <h1>Profile Page</h1>
      <p>Welcome, <b>{username}</b>!</p>
    </div>
  );
}

export default Profile;
