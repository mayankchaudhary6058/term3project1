// main.jsx
// Entry point for the Vite + React app
// Uses createRoot from react-dom/client (React 18+ API — Class 2)
// Wraps <App /> in <StrictMode> for development safety checks

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// createRoot (React 18+): replaces the older ReactDOM.render()
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
