// App.jsx
// Concepts covered:
//   - Component composition (importing and rendering multiple child components)
//   - Props passed from parent to child (userName, dateString → DashboardHeader)
//   - Conditional rendering via useState (active tab)
//   - useState at the top level (tab navigation)

import { useState } from "react";
import "./App.css";

import DashboardHeader from "./components/DashboardHeader";
import QuoteCard       from "./components/QuoteCard";
import MoodTracker     from "./components/MoodTracker";
import GoalTracker     from "./components/GoalTracker";
import HabitTracker    from "./components/HabitTracker";
import JournalWidget   from "./components/JournalWidget";
import QuoteList       from "./components/QuoteList";

// ── Tab configuration (data-driven nav — same concept as list rendering)
const TABS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "journal",   label: "Journal"   },
  { id: "quotes",    label: "Quotes"    },
];

// ── Format today's date nicely
function getTodayString() {
  return new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year:    "numeric",
    month:   "long",
    day:     "numeric",
  });
}

function App() {
  // STATE: Which tab is currently active
  const [activeTab, setActiveTab] = useState("dashboard");

  const dateString = getTodayString();

  return (
    <div className="app-shell">
      {/* ── Top navigation */}
      <nav className="app-nav">
        <div className="nav-inner">
          <div className="nav-brand">
            <span className="nav-logo">✦</span>
            <span className="nav-title">Daily Momentum</span>
          </div>

          {/* List rendering for nav tabs */}
          <div className="nav-tabs">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                className={`nav-tab ${activeTab === tab.id ? "nav-tab--active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ── Main content area */}
      <main className="app-main">
        <div className="content-wrapper">
          {/* Props passed down: userName and dateString */}
          <DashboardHeader userName="Learner" dateString={dateString} />

          {/* ── Conditional rendering: show content based on active tab */}

          {activeTab === "dashboard" && (
            <div className="dashboard-grid">
              {/* Quote card spans full width */}
              <div className="col-full">
                <QuoteCard />
              </div>

              {/* Two-column row: mood + goals */}
              <div className="col-half">
                <MoodTracker />
              </div>
              <div className="col-half">
                <GoalTracker />
              </div>

              {/* Full-width habits */}
              <div className="col-full">
                <HabitTracker />
              </div>
            </div>
          )}

          {activeTab === "journal" && (
            <div className="single-col">
              <JournalWidget />
            </div>
          )}

          {activeTab === "quotes" && (
            <div className="single-col">
              <QuoteList />
            </div>
          )}
        </div>
      </main>

      {/* ── Footer */}
      <footer className="app-footer">
        <p>Built with React · Class 1–5 concepts · Daily Momentum</p>
      </footer>
    </div>
  );
}

export default App;
