// JournalWidget.jsx
// Concepts covered:
//   - Multiple useState fields (controlled form — exactly as in Class 3 Form.jsx)
//   - Controlled inputs: value={state} + onChange={(e) => setState(e.target.value)}
//   - Form submission: build object, log it, reset all fields
//   - List rendering: past entries displayed with .map()
//   - Conditional rendering: show entries list vs empty state

import { useState } from "react";
import "./JournalWidget.css";

// Prompts to inspire the user's reflection
const reflectionPrompts = [
  "What's one win from yesterday?",
  "What would make today great?",
  "What am I grateful for right now?",
  "What's one thing I want to focus on?",
  "What did I learn recently?",
];

function JournalWidget() {
  // ── Controlled form fields (one useState per field — Class 3 pattern)
  const [entry, setEntry]   = useState("");
  const [feeling, setFeeling] = useState("");
  const [intention, setIntention] = useState("");

  // STATE: Array of submitted journal entries
  const [entries, setEntries] = useState([]);

  // STATE: Which prompt is currently shown
  const [promptIndex, setPromptIndex] = useState(0);

  // STATE: Whether the "saved" confirmation is showing
  const [showConfirm, setShowConfirm] = useState(false);

  // ── Handle form submission — mirrors Class 3 handleSignup pattern
  function handleSubmit() {
    if (!entry.trim()) return;

    const journalEntry = {
      id: Date.now(),
      entry: entry.trim(),
      feeling: feeling.trim() || "—",
      intention: intention.trim() || "—",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    console.log("Journal entry saved:", journalEntry);

    // Add to entries list (newest first)
    setEntries([journalEntry, ...entries]);

    // Reset all controlled inputs (Class 3: resetting form)
    setEntry("");
    setFeeling("");
    setIntention("");

    // Show confirmation flash
    setShowConfirm(true);
    setTimeout(() => setShowConfirm(false), 2500);
  }

  // ── Cycle to next reflection prompt
  function nextPrompt() {
    setPromptIndex((prev) => (prev + 1) % reflectionPrompts.length);
  }

  return (
    <div className="card journal-widget">
      <div className="journal-header">
        <div>
          <h2 className="section-title">Daily Reflection</h2>
          <p className="section-sub">A few lines a day compounds into clarity</p>
        </div>
        {/* Conditional rendering: saved confirmation */}
        {showConfirm && (
          <span className="journal-saved-badge">Saved ✓</span>
        )}
      </div>

      {/* Prompt display with cycle button */}
      <div className="journal-prompt-row">
        <p className="journal-prompt">
          <span className="prompt-icon">✦</span>{" "}
          {reflectionPrompts[promptIndex]}
        </p>
        <button className="btn-ghost-sm" onClick={nextPrompt}>
          Different prompt
        </button>
      </div>

      {/* ── Controlled textarea (main entry) */}
      <textarea
        className="journal-textarea"
        placeholder="Write freely — no judgement here..."
        value={entry}                                   // ← controlled: value from state
        onChange={(e) => setEntry(e.target.value)}      // ← controlled: update on change
        rows={4}
      />

      {/* ── Two smaller controlled inputs */}
      <div className="journal-fields">
        <div className="journal-field">
          <label className="journal-label">Today I feel</label>
          <input
            type="text"
            className="journal-input"
            placeholder="e.g. energised, anxious, hopeful..."
            value={feeling}
            onChange={(e) => setFeeling(e.target.value)}
          />
        </div>
        <div className="journal-field">
          <label className="journal-label">My intention</label>
          <input
            type="text"
            className="journal-input"
            placeholder="e.g. stay present, finish the project..."
            value={intention}
            onChange={(e) => setIntention(e.target.value)}
          />
        </div>
      </div>

      <button
        className="btn-save-entry"
        onClick={handleSubmit}
        disabled={!entry.trim()}
      >
        Save Entry
      </button>

      {/* ── Past entries list: conditional empty state + list rendering */}
      {entries.length === 0 ? (
        <p className="journal-empty">Your entries will appear here after saving.</p>
      ) : (
        <div className="entries-section">
          <p className="entries-heading">
            {entries.length} {entries.length === 1 ? "entry" : "entries"} today
          </p>

          {/* List rendering with .map() and key */}
          <ul className="entries-list">
            {entries.map((e) => (
              <li key={e.id} className="entry-item">
                <div className="entry-meta">
                  <span className="entry-time">{e.timestamp}</span>
                  {/* Conditional: only show feeling if it isn't the default */}
                  {e.feeling !== "—" && (
                    <span className="entry-feeling">feeling: {e.feeling}</span>
                  )}
                </div>
                <p className="entry-text">{e.entry}</p>
                {e.intention !== "—" && (
                  <p className="entry-intention">→ {e.intention}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default JournalWidget;
