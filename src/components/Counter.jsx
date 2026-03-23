// ============================================================
//  FILE: src/components/Counter.jsx
//  Assignment #5 – Task 1, 2, 3, 6
// ============================================================

import { useState } from "react";
import "../styles/Counter.css";

export default function Counter() {
  // Task 2: useState hook – counter starts at 0
  const [count, setCount] = useState(0);

  // Task 3: Functional state updates (use previous value)
  const increase = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const decrease = () => {
    // Task 6 (Challenge): Prevent counter going below 0
    setCount((prevCount) => (prevCount > 0 ? prevCount - 1 : 0));
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      <div className="counter-card-header">
        <div className="counter-avatar">🔢</div>
        <div className="counter-post-info">
          <span className="counter-username">Counter Component</span>
          <span className="counter-timestamp">useState · Functional Updates</span>
        </div>
        <span className="counter-badge">Task 1–3, 6</span>
      </div>

      <div className="counter-display-wrapper">
        <p className="counter-label">Current Count</p>
        <div
          className={`counter-number ${
            count === 0 ? "count-zero" : count > 9 ? "count-high" : "count-positive"
          }`}
        >
          {count}
        </div>
        {count === 0 && (
          <p className="counter-zero-hint">⚠️ Cannot go below 0</p>
        )}
      </div>

      <div className="counter-buttons">
        <button className="counter-btn btn-increase" onClick={increase}>
          <span className="btn-icon">＋</span>
          <span className="btn-label">Increase</span>
        </button>
        <button
          className={`counter-btn btn-decrease ${count === 0 ? "btn-disabled" : ""}`}
          onClick={decrease}
          disabled={count === 0}
        >
          <span className="btn-icon">－</span>
          <span className="btn-label">Decrease</span>
        </button>
        <button className="counter-btn btn-reset" onClick={reset}>
          <span className="btn-icon">↺</span>
          <span className="btn-label">Reset</span>
        </button>
      </div>

      <div className="counter-footer">
        <div className="footer-stat"><span>🔼</span> Increases: tracked by state</div>
        <div className="footer-stat"><span>⚡</span> Re-renders on every click</div>
      </div>
    </div>
  );
}