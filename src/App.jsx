import { useState } from "react";
import "./App.css";

function App() {
  const [showContent, setShowContent] = useState(false);

  return (
    <div className="app">
      <div className="card">

        <h1>Conditional Rendering Example</h1>

        <button onClick={() => setShowContent(!showContent)}>
          {showContent ? "Hide Content" : "Show Content"}
        </button>

        {showContent && (
          <div className="content">
            This content is displayed conditionally.
          </div>
        )}

      </div>
    </div>
  );
}

export default App;