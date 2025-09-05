import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function App() {
  const [level, setLevel] = useState("easy");
  const [useApi, setUseApi] = useState(true); // API with fallback to local JSON
  const navigate = useNavigate();

  const startQuiz = () => {
    navigate("/quiz", { state: { level, useApi } });
  };

  return (
    <div className="container">
      <div className="card fade-in" role="region" aria-label="Quiz start card">
        <h1>Quiz App</h1>
        <p className="meta">Pick difficulty and start. If internet fails, it will use local data.</p>

        <div className="row v" style={{gap:12, marginTop: 12}}>
          <label>
            Difficulty:&nbsp;
            <select value={level} onChange={e => setLevel(e.target.value)} aria-label="Select difficulty">
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </label>

          <label className="small">
            <input type="checkbox" checked={useApi} onChange={e => setUseApi(e.target.checked)} />
            &nbsp;Try API (Open Trivia DB) with fallback to local JSON
          </label>

          <div className="row" style={{gap: 8}}>
            <button className="btn primary" onClick={startQuiz} aria-label="Start quiz">Start Quiz</button>
          </div>
        </div>

        <p className="small" style={{marginTop: 10}}>Tip: Press 1/2/3/4 on keyboard to choose an option quickly.</p>
      </div>
    </div>
  );
}
