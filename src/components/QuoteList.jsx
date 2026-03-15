// QuoteList.jsx
// Concepts covered:
//   - List rendering with .map() and key
//   - Props: each QuoteListItem receives quote data as props
//   - useEffect with [filter] dependency — re-runs when filter changes
//   - Controlled select input (filter dropdown)
//   - Conditional rendering for empty state

import { useState, useEffect } from "react";
import { quotes } from "../data/quotes";
import "./QuoteList.css";

// ── Child component: renders a single quote row
// Receives all its data via props
function QuoteListItem({ quote, index }) {
  return (
    <li className="qlist-item" style={{ animationDelay: `${index * 0.04}s` }}>
      <span className="qlist-number">{String(index + 1).padStart(2, "0")}</span>
      <div className="qlist-content">
        <p className="qlist-text">"{quote.text}"</p>
        <span className="qlist-author">— {quote.author}</span>
      </div>
      <span className="tag qlist-category">{quote.category}</span>
    </li>
  );
}

// All unique categories from the quotes data
const allCategories = ["All", ...new Set(quotes.map((q) => q.category))];

function QuoteList() {
  // STATE: Currently selected category filter
  const [filter, setFilter] = useState("All");

  // STATE: Filtered quotes to show
  const [visibleQuotes, setVisibleQuotes] = useState(quotes);

  // ── useEffect with [filter] dependency
  // Runs once on mount AND whenever filter changes
  useEffect(() => {
    console.log(`Filter changed to: "${filter}" — updating quote list`);

    const filtered =
      filter === "All"
        ? quotes
        : quotes.filter((q) => q.category === filter);

    setVisibleQuotes(filtered);
  }, [filter]); // ← re-runs every time filter state changes

  return (
    <div className="card quote-list-card">
      <div className="qlist-header">
        <div>
          <h2 className="section-title">Quote Library</h2>
          <p className="section-sub">
            {visibleQuotes.length} quote{visibleQuotes.length !== 1 ? "s" : ""}{" "}
            {filter !== "All" ? `in "${filter}"` : "in total"}
          </p>
        </div>

        {/* Controlled select — filter by category */}
        <select
          className="qlist-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          {allCategories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Conditional rendering: empty state when no results */}
      {visibleQuotes.length === 0 ? (
        <p className="qlist-empty">No quotes found for this category.</p>
      ) : (
        /* List rendering — .map() with key on each item */
        <ul className="qlist">
          {visibleQuotes.map((quote, index) => (
            <QuoteListItem
              key={quote.id}
              quote={quote}
              index={index}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default QuoteList;
