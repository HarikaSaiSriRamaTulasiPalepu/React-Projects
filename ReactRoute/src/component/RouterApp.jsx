import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  Outlet,
  useNavigate,
} from "react-router-dom";
import "./RouterApp.css";

function Home() {
  return (
    <div className="card">
      <h2>🏠 Home Page</h2>
      <p>Role Based Dashboard</p>
    </div>
  );
}


function Login({ setIsLoggedIn, setRole }) {
  const navigate = useNavigate();

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const handleLogin = () => {
    if (
      username === "student" &&
      password === "student123"
    ) {
      setIsLoggedIn(true);
      setRole("student");
      navigate("/student");
    } else if (
      username === "admin" &&
      password === "admin123"
    ) {
      setIsLoggedIn(true);
      setRole("admin");
      navigate("/admin");
    } else {
      setError("Invalid Credentials");
    }
  };

  return (
    <div className="card">
      <h2>🔐 Login</h2>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) =>
          setUsername(e.target.value)
        }
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <br />
      <br />

      <button onClick={handleLogin}>
        Login
      </button>

      <p style={{ color: "red" }}>
        {error}
      </p>

      <hr />

      <p>
        Student:
        student / student123
      </p>

      <p>
        Admin:
        admin / admin123
      </p>
    </div>
  );
}

/* Protected Route */
function ProtectedRoute({ isLoggedIn }) {
  return isLoggedIn ? (
    <Outlet />
  ) : (
    <Navigate to="/login" />
  );
}

/* Student Dashboard */
function StudentDashboard() {
  return (
    <div className="card">
      <h2>🎓 Student Dashboard</h2>

      <div className="links">
        <Link to="profile">
          Profile
        </Link>

        <Link to="courses">
          Courses
        </Link>
      </div>

      <Outlet />
    </div>
  );
}

function StudentProfile() {
  return <h3>👤 Student Profile</h3>;
}

function Courses() {
  return <h3>📚 My Courses</h3>;
}


function AdminDashboard() {
  return (
    <div className="card">
      <h2>👨‍💼 Admin Dashboard</h2>

      <div className="links">
        <Link to="users">
          Users
        </Link>

        <Link to="settings">
          Settings
        </Link>
      </div>

      <Outlet />
    </div>
  );
}

function Users() {
  return <h3>👥 Manage Users</h3>;
}

function Settings() {
  return <h3>⚙️ Admin Settings</h3>;
}

/* Logout */
function Logout({
  setIsLoggedIn,
  setRole,
}) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
    setRole("");
    navigate("/");
  };

  return (
    <button
      className="logout"
      onClick={handleLogout}
    >
      Logout
    </button>
  );
}


function RouterApp() {
  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  const [role, setRole] =
    useState("");

  return (
    <BrowserRouter>
      <div className="container">
        <h1>
          React Role Based Dashboard
        </h1>

        <nav className="navbar">
          <Link to="/">Home</Link>

          <Link to="/login">
            Login
          </Link>

          {role === "student" && (
            <Link to="/student">
              Student Dashboard
            </Link>
          )}

          {role === "admin" && (
            <Link to="/admin">
              Admin Dashboard
            </Link>
          )}
        </nav>

        {isLoggedIn && (
          <Logout
            setIsLoggedIn={
              setIsLoggedIn
            }
            setRole={setRole}
          />
        )}

        <Routes>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/login"
            element={
              <Login
                setIsLoggedIn={
                  setIsLoggedIn
                }
                setRole={setRole}
              />
            }
          />

          <Route
            element={
              <ProtectedRoute
                isLoggedIn={
                  isLoggedIn
                }
              />
            }
          >
            {/* Student */}
            <Route
              path="/student"
              element={
                <StudentDashboard />
              }
            >
              <Route
                path="profile"
                element={
                  <StudentProfile />
                }
              />

              <Route
                path="courses"
                element={<Courses />}
              />
            </Route>

            {/* Admin */}
            <Route
              path="/admin"
              element={
                <AdminDashboard />
              }
            >
              <Route
                path="users"
                element={<Users />}
              />

              <Route
                path="settings"
                element={
                  <Settings />
                }
              />
            </Route>
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default RouterApp;