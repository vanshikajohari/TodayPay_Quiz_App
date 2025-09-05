import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { updateHighScore, getHighScores, clearHighScores } from "./utils.js";

export default function ResultPage() {
  const nav = useNavigate();
  const { state } = useLocation();
  const score = state?.score ?? 0;
  const total = state?.total ?? 0;
  const level = state?.level ?? "easy";
  const answers = state?.answers ?? [];

  useEffect(() => {
    if (total > 0) updateHighScore(level, score, total);
  }, [level, score, total]);

  const highs = getHighScores();
  const myHigh = highs[level];

  if (!total) {
    return (
      <div className="container">
        <div className="card">
          <h2>No result to show</h2>
          <p className="meta">Start a new quiz.</p>
          <button className="btn" onClick={() => nav("/")}>Go Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card fade-in" role="region" aria-label="Results card">
        <h2>You scored {score}/{total}</h2>
        {myHigh && (
          <p className="meta" style={{marginBottom: 8}}>Best on <b>{level}</b>: {myHigh.score}/{myHigh.total}</p>
        )}

        <div className="row v" style={{gap: 8, maxHeight: 320, overflow: 'auto', marginTop: 12}}>
          {answers.map((a, i) => (
            <div key={i} className={"answer " + (a.picked === a.right ? "good" : "bad")} style={{padding: 10, borderRadius: 10, border: "1px solid"}}>
              <p><b>Q:</b> {a.q}</p>
              <p><b>Your:</b> {a.picked}</p>
              <p><b>Right:</b> {a.right}</p>
            </div>
          ))}
        </div>

        <div className="row" style={{gap: 8, marginTop: 14}}>
          <button className="btn" onClick={() => nav("/")} aria-label="Go to home">Home</button>
          <button className="btn primary" onClick={() => nav("/quiz")} aria-label="Restart quiz">Restart</button>
          <button className="btn" onClick={() => { clearHighScores(); nav(0); }} aria-label="Clear high scores">Clear High Scores</button>
        </div>
      </div>
    </div>
  );
}
