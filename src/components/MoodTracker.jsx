// MoodTracker.jsx
// Concepts covered:
//   - useState (single value — selected mood id)
//   - List rendering with .map() and key
//   - Conditional rendering (&&, ternary) for messages and styles
//   - Props: MoodButton receives mood data as props

import { useState } from "react";
import { moods } from "../data/quotes";
import "./MoodTracker.css";

// ── Child component: renders a single mood option
// Props: mood (object), isSelected (boolean), onSelect (function)
function MoodButton({ mood, isSelected, onSelect }) {
  return (
    <button
      className={`mood-btn ${isSelected ? "mood-btn--active" : ""}`}
      style={isSelected ? { borderColor: mood.color, boxShadow: `0 0 0 3px ${mood.color}22` } : {}}
      onClick={() => onSelect(mood.id)}
      title={mood.label}
    >
      <span className="mood-emoji">{mood.emoji}</span>
      <span className="mood-label">{mood.label}</span>

      {/* Conditional rendering with &&: show selected dot only when active */}
      {isSelected && <span className="mood-dot" style={{ background: mood.color }} />}
    </button>
  );
}

// ── Messages to show based on chosen mood
const moodMessages = {
  great:   "You're radiating energy. Let's make today legendary.",
  good:    "Locked in. Use that focus for something that matters.",
  okay:    "Steady wins the race. Keep showing up.",
  low:     "Rest is productive too. Be gentle with yourself.",
  bad:     "Every storm passes. You've gotten through harder days.",
};

function MoodTracker() {
  // STATE: The id of the currently selected mood (null = none selected)
  const [selectedMood, setSelectedMood] = useState(null);

  // Derived: find the full mood object from the selected id
  const activeMood = moods.find((m) => m.id === selectedMood);

  return (
    <div className="card mood-tracker">
      <h2 className="section-title">How are you today?</h2>
      <p className="section-sub">Check in with yourself</p>

      {/* List rendering: .map() over moods array with key */}
      <div className="mood-grid">
        {moods.map((mood) => (
          <MoodButton
            key={mood.id}
            mood={mood}
            isSelected={selectedMood === mood.id}
            onSelect={setSelectedMood}
          />
        ))}
      </div>

      {/* Conditional rendering with &&: message block only shows when a mood is selected */}
      {activeMood && (
        <div
          className="mood-message"
          style={{ borderLeftColor: activeMood.color }}
        >
          <p className="mood-message-text">{moodMessages[activeMood.id]}</p>

          {/* Nested conditional: encourage self-care when mood is "bad" */}
          {activeMood.id === "bad" && (
            <p className="mood-care-tip">
              💡 Consider a 5-minute walk or calling someone you trust.
            </p>
          )}
        </div>
      )}

      {/* Conditional: prompt if no mood selected yet */}
      {!selectedMood && (
        <p className="mood-prompt">Select a mood above to get a message ↑</p>
      )}
    </div>
  );
}

export default MoodTracker;
