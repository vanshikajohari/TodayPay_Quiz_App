// small helpers kept simple
export function decodeHtml(str) {
  const txt = document.createElement("textarea");
  txt.innerHTML = str;
  return txt.value;
}

export function shuffle(arr) {
  // Fisher-Yates shuffle
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// persistence
const KEY = "quiz_state_v1";
export function saveState(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
}
export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}
export function clearState() {
  try { localStorage.removeItem(KEY); } catch {}
}

const HS_KEY = "quiz_highscores_v1";
export function updateHighScore(level, score, total) {
  try {
    const hs = JSON.parse(localStorage.getItem(HS_KEY) || "{}");
    const prev = hs[level] || { score: 0, total: total || 0, date: "" };
    if (score > prev.score) {
      hs[level] = { score, total, date: new Date().toISOString() };
      localStorage.setItem(HS_KEY, JSON.stringify(hs));
    }
  } catch {}
}
export function getHighScores() {
  try { return JSON.parse(localStorage.getItem(HS_KEY) || "{}"); } catch { return {}; }
}
export function clearHighScores() {
  try { localStorage.removeItem(HS_KEY); } catch {}
}
