// QuoteCard.jsx
// Concepts covered: useState, useEffect (empty deps = run once on mount),
//                   conditional rendering, props via data import

import { useState, useEffect } from "react";
import { quotes } from "../data/quotes";
import "./QuoteCard.css";

// ── Helper: pick a random item from an array
function getRandomQuote(excludeId = null) {
  const pool = quotes.filter((q) => q.id !== excludeId);
  return pool[Math.floor(Math.random() * pool.length)];
}

function QuoteCard() {
  // STATE: Which quote is currently shown
  const [currentQuote, setCurrentQuote] = useState(null);

  // STATE: Track how many quotes the user has browsed
  const [viewCount, setViewCount] = useState(0);

  // STATE: Is the card in a "saved" state?
  const [saved, setSaved] = useState(false);

  // ── useEffect: runs ONCE after first render (empty dependency array [])
  // This is where we "load" the initial quote — simulates fetching from an API
  useEffect(() => {
    const initial = getRandomQuote();
    setCurrentQuote(initial);
    setViewCount(1);
    console.log("QuoteCard mounted — initial quote loaded");
  }, []); // ← empty [] means: only run on mount

  // ── Event handler: shuffle to a new quote
  function handleNewQuote() {
    const next = getRandomQuote(currentQuote?.id);
    setCurrentQuote(next);
    setViewCount((prev) => prev + 1);
    setSaved(false); // reset saved when showing a new quote
  }

  // ── Conditional rendering: show a loading state while quote is null
  if (!currentQuote) {
    return (
      <div className="quote-card">
        <p className="quote-loading">Loading your daily quote...</p>
      </div>
    );
  }

  return (
    <div className="quote-card">
      <div className="quote-mark">"</div>

      <p className="quote-text">{currentQuote.text}</p>

      <div className="quote-footer">
        <div className="quote-author">
          <span className="quote-author-name">— {currentQuote.author}</span>
          <span className="tag quote-category-tag">{currentQuote.category}</span>
        </div>

        <div className="quote-actions">
          {/* Conditional rendering with ternary: show "Saved ✓" or "Save" */}
          <button
            className="btn-ghost"
            onClick={() => setSaved(!saved)}
          >
            {saved ? "Saved ✓" : "Save"}
          </button>

          <button className="btn-gold" onClick={handleNewQuote}>
            New Quote
          </button>
        </div>
      </div>

      {/* Conditional rendering with &&: only show counter once user has viewed >1 quote */}
      {viewCount > 1 && (
        <p className="quote-counter">{viewCount} quotes explored today</p>
      )}
    </div>
  );
}

export default QuoteCard;
