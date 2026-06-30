import React, {
  useState,
  useContext,
  createContext,
  useRef,
  useReducer,
  useEffect,
  useMemo,
  useCallback,
} from "react";
import "./StudyPlanner.css";
const UserContext = createContext();

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        {
          id: Date.now(),
          name: action.payload,
          completed: false,
        },
      ];

    case "DELETE":
      return state.filter((subject) => subject.id !== action.payload);

    case "TOGGLE":
      return state.map((subject) =>
        subject.id === action.payload
          ? { ...subject, completed: !subject.completed }
          : subject
      );

    default:
      return state;
  }
};

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (username && password) {
      onLogin(username);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Study Planner</h1>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleSubmit}>Login</button>
      </div>
    </div>
  );
}

function Dashboard({ subjects, dispatch }) {
  const [subject, setSubject] = useState("");
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const addSubject = useCallback(() => {
    if (!subject.trim()) return;

    dispatch({
      type: "ADD",
      payload: subject,
    });

    setSubject("");
    inputRef.current.focus();
  }, [subject, dispatch]);

  const deleteSubject = useCallback(
    (id) => {
      dispatch({
        type: "DELETE",
        payload: id,
      });
    },
    [dispatch]
  );

  const completeSubject = useCallback(
    (id) => {
      dispatch({
        type: "TOGGLE",
        payload: id,
      });
    },
    [dispatch]
  );

  const total = useMemo(() => subjects.length, [subjects]);

  const completed = useMemo(
    () => subjects.filter((s) => s.completed).length,
    [subjects]
  );

  const pending = useMemo(
    () => subjects.filter((s) => !s.completed).length,
    [subjects]
  );

  return (
    <div>
      <h2>Dashboard</h2>

      <div className="stats">
        <div className="box">
          <h3>{total}</h3>
          <p>Total</p>
        </div>

        <div className="box">
          <h3>{completed}</h3>
          <p>Completed</p>
        </div>

        <div className="box">
          <h3>{pending}</h3>
          <p>Pending</p>
        </div>
      </div>

      <div className="add-section">
        <input
          ref={inputRef}
          type="text"
          placeholder="Enter Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <button onClick={addSubject}>Add</button>
      </div>

      <div className="subject-list">
        {subjects.map((item) => (
          <div className="subject-card" key={item.id}>
            <span
              className={item.completed ? "completed" : ""}
            >
              {item.name}
            </span>

            <div>
              <button
                className="complete-btn"
                onClick={() => completeSubject(item.id)}
              >
                ✓
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteSubject(item.id)}
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Profile() {
  const user = useContext(UserContext);

  return (
    <div className="profile-card">
      <h2>Profile</h2>

      <h3>Welcome, {user}</h3>

      <p>Keep tracking your study progress daily.</p>
    </div>
  );
}

export default function StudyPlanner() {
  const [user, setUser] = useState("");
  const [page, setPage] = useState("dashboard");

  const [subjects, dispatch] = useReducer(reducer, [], () => {
    const saved = localStorage.getItem("subjects");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("subjects", JSON.stringify(subjects));
  }, [subjects]);

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <UserContext.Provider value={user}>
      <div className="app">
        <header>
          <h1>Study Planner Dashboard</h1>

          <div>
            <button
              className={page === "dashboard" ? "active" : ""}
              onClick={() => setPage("dashboard")}
            >
              Dashboard
            </button>

            <button
              className={page === "profile" ? "active" : ""}
              onClick={() => setPage("profile")}
            >
              Profile
            </button>

            <button
              onClick={() => setUser("")}
            >
              Logout
            </button>
          </div>
        </header>

        {page === "dashboard" ? (
          <Dashboard
            subjects={subjects}
            dispatch={dispatch}
          />
        ) : (
          <Profile />
        )}
      </div>
    </UserContext.Provider>
  );
}