import { useState } from "react";
import "./Login.css";

function Login({ setUser }) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = () => {
    if (name.trim()) {
      setUser(name);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Habit Tracker Login</h1>

        <input
          type="text"
          placeholder="Enter Username"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={loginUser}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;