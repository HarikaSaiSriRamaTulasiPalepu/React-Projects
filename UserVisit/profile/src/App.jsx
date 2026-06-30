import React, { useState, useEffect } from "react";

function App() {
  const [visits, setVisits] = useState(0);

  const handleVisit = () => {
    setVisits(visits + 1);
  };

  useEffect(() => {
    document.title = `Visits: ${visits}`;
  }, [visits]);

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        fontFamily: "Arial"
      }}
    >
      <h1>Profile Visit Counter</h1>

      <h2>Visits: {visits}</h2>

      <button
        onClick={handleVisit}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Visit Profile
      </button>

      {visits >= 5 && (
        <h2 style={{ color: "green", marginTop: "20px" }}>
          Popular Profile ⭐
        </h2>
      )}
    </div>
  );
}

export default App;