import { useContext } from "react";
import "./Profile.css";
import { UserContext } from "./UserContext";

function Profile({ completed }) {
  const user = useContext(UserContext);

  return (
    <div className="profile">
      <h1>Profile Page</h1>

      <h2>Username: {user}</h2>

      <h2>
        Completed Habits:
        {completed}
      </h2>
    </div>
  );
}

export default Profile;