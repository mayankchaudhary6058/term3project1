// DashboardHeader.jsx
// Concepts covered:
//   - Props (date string passed from App)
//   - useEffect with [] — runs once to set the greeting
//   - useState for greeting string
//   - Conditional rendering via ternary

import { useState, useEffect } from "react";
import "./DashboardHeader.css";

// Props: userName (string), dateString (string)
function DashboardHeader({ userName, dateString }) {
  // STATE: Greeting changes based on time of day
  const [greeting, setGreeting] = useState("Good day");
  const [streakCount, setStreakCount] = useState(7); // simulated streak

  // useEffect: runs once on mount to calculate time-based greeting
  useEffect(() => {
    const hour = new Date().getHours();

    // Ternary chaining to pick greeting
    const timeGreeting =
      hour < 12 ? "Good morning" :
      hour < 17 ? "Good afternoon" :
      "Good evening";

    setGreeting(timeGreeting);
  }, []); // [] = run only once on mount

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <p className="header-date">{dateString}</p>
        <h1 className="header-greeting">
          {greeting}, <span className="header-name">{userName}</span>
        </h1>
        <p className="header-tagline">Make today count.</p>
      </div>

      <div className="header-right">
        {/* Streak badge */}
        <div className="streak-badge">
          <span className="streak-fire">🔥</span>
          <div className="streak-info">
            <span className="streak-num">{streakCount}</span>
            <span className="streak-label">day streak</span>
          </div>
        </div>

        {/* Conditional rendering: show motivational nudge if streak is >= 7 */}
        {streakCount >= 7 && (
          <p className="streak-milestone">One week strong!</p>
        )}
      </div>
    </header>
  );
}

export default DashboardHeader;
