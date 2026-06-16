import React, { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  const increase = () => setCount((prev) => prev + 1);
  const decrease = () => setCount((prev) => prev - 1);
  const reset = () => setCount(0);

  return (
    <div className="app">
      <h1 className="app-title">Counter</h1>

      <div className="counter-display">{count}</div>

      <div className="button-row">
        <button onClick={decrease}>Decrease</button>
        <button onClick={reset}>Reset</button>
        <button onClick={increase}>Increase</button>
      </div>

      {count >= 5 && <p className="goal-message">Goal Reached!</p>}

      <h2 className="section-title">Custom Message</h2>

      <input
        type="text"
        placeholder="Type a message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="message-input"
      />

      <p className="message-display">{message}</p>
    </div>
  );
}

export default App;
