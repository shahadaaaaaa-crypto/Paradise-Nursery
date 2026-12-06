
import React from "react";
import "./App.css";

function App() {
  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1>Paradise Nursery</h1>

        <p>
          Bring Nature Home with Beautiful Houseplants
        </p>

        <button
          className="get-started-btn"
          onClick={() => {
            window.location.href = "./plants";
          }}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;
