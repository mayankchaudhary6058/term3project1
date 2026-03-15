// GoalTracker.jsx
// Concepts covered:
//   - useState with an array (add / toggle / delete items)
//   - Controlled input (value + onChange)
//   - List rendering with .map() and unique key
//   - Conditional rendering (&& and ternary)
//   - Component composition: renders GoalItem for each goal

import { useState } from "react";
import { defaultGoals } from "../data/quotes";
import GoalItem from "./GoalItem";
import "./GoalTracker.css";

function GoalTracker() {
  // STATE: Array of goal objects — each has { id, text, done }
  const [goals, setGoals] = useState(defaultGoals);

  // STATE: Controlled input — tracks what the user is typing
  const [inputText, setInputText] = useState("");

  // ── Add a new goal from the controlled input
  function handleAddGoal() {
    const trimmed = inputText.trim();
    if (!trimmed) return; // guard: don't add empty goals

    const newGoal = {
      id: Date.now(), // simple unique id using timestamp
      text: trimmed,
      done: false,
    };

    setGoals([...goals, newGoal]); // spread existing goals + add new one
    setInputText(""); // reset controlled input
  }

  // ── Toggle a goal's done status (immutable update — create new array)
  function handleToggle(id) {
    setGoals(
      goals.map((goal) =>
        goal.id === id ? { ...goal, done: !goal.done } : goal
      )
    );
  }

  // ── Delete a goal by filtering it out
  function handleDelete(id) {
    setGoals(goals.filter((goal) => goal.id !== id));
  }

  // ── Submit on Enter key
  function handleKeyDown(e) {
    if (e.key === "Enter") handleAddGoal();
  }

  // Derived values (computed from state, not stored separately)
  const doneCount = goals.filter((g) => g.done).length;
  const totalCount = goals.length;
  const progressPercent = totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100);

  return (
    <div className="card goal-tracker">
      {/* Header */}
      <div className="goal-header">
        <div>
          <h2 className="section-title">Today's Goals</h2>
          {/* Conditional rendering: show different message based on progress */}
          <p className="section-sub">
            {progressPercent === 100
              ? "All done — you crushed it! 🎉"
              : `${doneCount} of ${totalCount} complete`}
          </p>
        </div>

        {/* Progress ring */}
        <div className="progress-ring-wrap">
          <svg width="52" height="52" viewBox="0 0 52 52">
            <circle cx="26" cy="26" r="22" fill="none" stroke="var(--border)" strokeWidth="4" />
            <circle
              cx="26" cy="26" r="22"
              fill="none"
              stroke={progressPercent === 100 ? "var(--green)" : "var(--gold)"}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 22}`}
              strokeDashoffset={`${2 * Math.PI * 22 * (1 - progressPercent / 100)}`}
              transform="rotate(-90 26 26)"
              style={{ transition: "stroke-dashoffset 0.5s ease" }}
            />
          </svg>
          <span className="progress-pct">{progressPercent}%</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="progress-bar-track">
        <div
          className="progress-bar-fill"
          style={{
            width: `${progressPercent}%`,
            backgroundColor: progressPercent === 100 ? "var(--green)" : "var(--gold)",
          }}
        />
      </div>

      {/* Goal list — .map() with key */}
      <ul className="goal-list">
        {/* Conditional rendering: empty state */}
        {goals.length === 0 ? (
          <li className="goal-empty">No goals yet. Add one below ↓</li>
        ) : (
          goals.map((goal) => (
            // key must be on the outermost element returned from map
            <GoalItem
              key={goal.id}
              goal={goal}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))
        )}
      </ul>

      {/* Controlled input + add button */}
      <div className="goal-input-row">
        <input
          type="text"
          className="goal-input"
          placeholder="Add a new goal..."
          value={inputText}                               // ← controlled: value from state
          onChange={(e) => setInputText(e.target.value)} // ← controlled: update state on change
          onKeyDown={handleKeyDown}
        />
        <button
          className="btn-gold"
          onClick={handleAddGoal}
          disabled={!inputText.trim()}
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default GoalTracker;
