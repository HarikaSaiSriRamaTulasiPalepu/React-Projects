import React, {
  useState,
  useReducer,
  useMemo,
  useCallback,
} from "react";

import Login from "./Features/Login";
import Dashboard from "./Features/Dashboard";
import Profile from "./Features/Profile";
import { UserContext } from "./Features/UserContext";
import "./App.css";


const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_HABIT":
      return [
        ...state,
        {
          id: Date.now(),
          text: action.payload,
          completed: false,
        },
      ];

    case "DELETE_HABIT":
      return state.filter(
        (habit) => habit.id !== action.payload
      );

    case "COMPLETE_HABIT":
      return state.map((habit) =>
        habit.id === action.payload
          ? {
              ...habit,
              completed: !habit.completed,
            }
          : habit
      );

    default:
      return state;
  }
};

function App() {
  const savedHabits =
    JSON.parse(localStorage.getItem("habits")) || [];

  const [user, setUser] = useState("");
  const [page, setPage] = useState("dashboard");

  const [habits, dispatch] = useReducer(
    reducer,
    savedHabits
  );

  const addHabit = useCallback((text) => {
    dispatch({
      type: "ADD_HABIT",
      payload: text,
    });
  }, []);

  const deleteHabit = useCallback((id) => {
    dispatch({
      type: "DELETE_HABIT",
      payload: id,
    });
  }, []);

  const completeHabit = useCallback((id) => {
    dispatch({
      type: "COMPLETE_HABIT",
      payload: id,
    });
  }, []);

  const total = useMemo(
    () => habits.length,
    [habits]
  );

  const completed = useMemo(
    () =>
      habits.filter(
        (habit) => habit.completed
      ).length,
    [habits]
  );

  const pending = useMemo(
    () => total - completed,
    [total, completed]
  );

  if (!user) {
    return <Login setUser={setUser} />;
  }

  return (
    <UserContext.Provider value={user}>
      <div className="container">
        <nav>
          <button onClick={() => setPage("dashboard")}>
            Dashboard
          </button>

          <button onClick={() => setPage("profile")}>
            Profile
          </button>

          <button onClick={() => setUser("")}>
            Logout
          </button>
        </nav>

        {page === "dashboard" ? (
          <Dashboard
            habits={habits}
            addHabit={addHabit}
            deleteHabit={deleteHabit}
            completeHabit={completeHabit}
            total={total}
            completed={completed}
            pending={pending}
          />
        ) : (
          <Profile completed={completed} />
        )}
      </div>
    </UserContext.Provider>
  );
}

export default App;
