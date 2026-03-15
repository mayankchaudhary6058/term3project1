// HabitTracker.jsx
// Concepts covered:
//   - useState with an array of objects
//   - useEffect with dependency array [habits] — updates document.title when habits change
//   - List rendering with .map() and key
//   - Props: HabitRow receives individual habit data as props
//   - Conditional rendering (ternary for progress color)

import { useState, useEffect } from "react";
import { habits } from "../data/quotes";
import "./HabitTracker.css";

// ── Child component: one row per habit
// Props: habit (from habits data), count (current value), onIncrement, onDecrement
function HabitRow({ habit, count, onIncrement, onDecrement }) {
  const progressPct = Math.min(Math.round((count / habit.max) * 100), 100);
  const isComplete = count >= habit.max;

  return (
    <div className={`habit-row ${isComplete ? "habit-row--done" : ""}`}>
      <span className="habit-icon">{habit.icon}</span>

      <div className="habit-info">
        <div className="habit-name-row">
          <span className="habit-name">{habit.name}</span>
          {/* Conditional rendering: badge appears when complete */}
          {isComplete && <span className="habit-badge">Done!</span>}
        </div>

        {/* Progress bar */}
        <div className="habit-bar-track">
          <div
            className="habit-bar-fill"
            style={{
              width: `${progressPct}%`,
              // Ternary: green when complete, gold otherwise
              backgroundColor: isComplete ? "var(--green)" : "var(--gold)",
            }}
          />
        </div>
      </div>

      {/* Value display */}
      <div className="habit-controls">
        <button className="habit-btn habit-btn--minus" onClick={() => onDecrement(habit.id)}>
          −
        </button>
        <span className="habit-count">
          {count}
          <small>{habit.unit}</small>
        </span>
        <button className="habit-btn habit-btn--plus" onClick={() => onIncrement(habit.id)}>
          +
        </button>
      </div>
    </div>
  );
}

function HabitTracker() {
  // STATE: An object mapping habit id → current count
  // Initialise all habits to 0
  const [counts, setCounts] = useState(
    Object.fromEntries(habits.map((h) => [h.id, 0]))
  );

  // ── useEffect: runs whenever counts changes ([counts] dependency)
  // Updates the browser tab title to reflect total progress
  useEffect(() => {
    const totalDone = habits.filter((h) => counts[h.id] >= h.max).length;
    document.title = totalDone > 0
      ? `Daily Momentum — ${totalDone}/${habits.length} habits done`
      : "Daily Momentum";

    console.log("Habits updated → document.title changed");

    // Cleanup: reset title when component unmounts
    return () => {
      document.title = "Daily Momentum";
    };
  }, [counts]); // ← runs every time counts object changes

  // ── Increment a habit's count (won't exceed max)
  function handleIncrement(id) {
    const habit = habits.find((h) => h.id === id);
    setCounts((prev) => ({
      ...prev,
      [id]: Math.min(prev[id] + habit.step, habit.max),
    }));
  }

  // ── Decrement a habit's count (won't go below 0)
  function handleDecrement(id) {
    const habit = habits.find((h) => h.id === id);
    setCounts((prev) => ({
      ...prev,
      [id]: Math.max(prev[id] - habit.step, 0),
    }));
  }

  // Derived: how many habits are complete
  const completedCount = habits.filter((h) => counts[h.id] >= h.max).length;

  return (
    <div className="card habit-tracker">
      <div className="habit-header">
        <div>
          <h2 className="section-title">Daily Habits</h2>
          <p className="section-sub">
            {/* Ternary: all done vs in-progress message */}
            {completedCount === habits.length
              ? "Perfect day — all habits complete!"
              : `${completedCount} of ${habits.length} habits done`}
          </p>
        </div>
        <div className="habit-score">
          <span className="habit-score-num">{completedCount}</span>
          <span className="habit-score-total">/{habits.length}</span>
        </div>
      </div>

      {/* List rendering with .map() */}
      <div className="habit-list">
        {habits.map((habit) => (
          <HabitRow
            key={habit.id}
            habit={habit}
            count={counts[habit.id]}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
          />
        ))}
      </div>
    </div>
  );
}

export default HabitTracker;
