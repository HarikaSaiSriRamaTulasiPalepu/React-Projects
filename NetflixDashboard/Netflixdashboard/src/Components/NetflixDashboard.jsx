import React, { useState } from "react";
import "./NetflixDashboard.css";

function NetflixDashboard() {
  const [plan, setPlan] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState(true);

  const upgradePlan = () => {
    if (plan === "") {
      setPlan("Basic");
      setPrice("₹199/month");
    } else if (plan === "Basic") {
      setPlan("Standard");
      setPrice("₹499/month");
    } else if (plan === "Standard") {
      setPlan("Premium");
      setPrice("₹649/month");
    }
  };

  const pauseSubscription = () => {
    setStatus(false);
  };

  const resumeSubscription = () => {
    setStatus(true);
  };

  return (
    <div className="netflix-container">
      <div className="dashboard-card">
        <h1>Netflix Subscription Dashboard</h1>

        <h2>Plan: {plan || "No Plan"}</h2>
        <h3>Price: {price || "₹0"}</h3>
        <h3>Status: {status ? "Active" : "Paused"}</h3>

        <div className="button-group">
          <button onClick={upgradePlan}>
            Upgrade Plan
          </button>

          <button onClick={pauseSubscription}>
            Pause Subscription
          </button>

          <button onClick={resumeSubscription}>
            Resume Subscription
          </button>
        </div>

        {status ? (
          <p className="active">✅ Enjoy your shows!</p>
        ) : (
          <p className="paused">❌ Subscription Paused</p>
        )}

        {plan === "Premium" && (
          <h3 className="premium">
            ⭐ Ultra HD Enabled
          </h3>
        )}
      </div>
    </div>
  );
}

export default NetflixDashboard;