import {
  useState,
  useEffect,
  useRef,
} from "react";

import "./Dashboard.css";

function Dashboard({
  habits,
  addHabit,
  deleteHabit,
  completeHabit,
  total,
  completed,
  pending,
}) {
  const [text, setText] = useState("");

  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "habits",
      JSON.stringify(habits)
    );
  }, [habits]);

  const handleAdd = () => {
    if (text.trim()) {
      addHabit(text);
      setText("");
    }
  };

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      <input
        ref={inputRef}
        value={text}
        placeholder="Add Habit"
        onChange={(e) =>
          setText(e.target.value)
        }
      />

      <button onClick={handleAdd}>
        Add Habit
      </button>

      <div className="stats">
        <div className="box">
          Total: {total}
        </div>

        <div className="box">
          Completed: {completed}
        </div>

        <div className="box">
          Pending: {pending}
        </div>
      </div>

      {habits.map((habit) => (
        <div
          className="card"
          key={habit.id}
        >
          <h3>
            {habit.completed ? "✅" : "❌"}
            {habit.text}
          </h3>

          <div>
            <button
              onClick={() =>
                completeHabit(habit.id)
              }
            >
              Complete
            </button>

            <button
              onClick={() =>
                deleteHabit(habit.id)
              }
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;