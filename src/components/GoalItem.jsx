// GoalItem.jsx
// Concepts covered: props (destructuring), conditional rendering (ternary + &&)

import "./GoalItem.css";

// Props are destructured directly in the function signature
function GoalItem({ goal, onToggle, onDelete }) {
  return (
    <li className={`goal-item ${goal.done ? "goal-item--done" : ""}`}>
      {/* Checkbox controlled via props */}
      <button
        className={`goal-check ${goal.done ? "goal-check--checked" : ""}`}
        onClick={() => onToggle(goal.id)}
        aria-label={goal.done ? "Mark incomplete" : "Mark complete"}
      >
        {/* Conditional rendering: show checkmark icon only when done */}
        {goal.done && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M2 6l3 3 5-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      {/* Ternary: struck-through text when done */}
      <span className="goal-text">
        {goal.text}
      </span>

      <button
        className="goal-delete"
        onClick={() => onDelete(goal.id)}
        aria-label="Delete goal"
      >
        ×
      </button>
    </li>
  );
}

export default GoalItem;
