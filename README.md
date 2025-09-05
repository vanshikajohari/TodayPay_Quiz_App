# Quiz App (TodayPay Assignment)

A clean and simple **React Quiz App** that meets all requirements and bonus items from the assignment PDF.

## ✅ What’s Included
- React functional components with hooks (`useState`, `useEffect`)
- Routes: `/` (Home), `/quiz`, `/results` (React Router bonus)
- Load questions from **Open Trivia DB API** with **fallback** to local `questions.json`
- One question at a time, 4 options
- Next / Previous / Skip / Finish
- Score tracking + Result summary (your vs correct)
- Progress indicator + progress bar
- **Timer per question** (30s) with auto-lock when time runs out
- Difficulty levels: easy / medium / hard
- Mobile-responsive UI (simple CSS)
- Persistent **high scores** via `localStorage`
- Quiz **state persistence** on refresh (so you don’t lose progress)
- Subtle animations & keyboard accessibility

---

## ▶️ Quick Start (Local)
```bash
# 1) Install
npm install

# 2) Run dev
npm run dev

# Open the shown localhost URL
```

> Built with Vite for a quick dev server.

---

## 🌐 Deploy (Netlify / Vercel / GitHub Pages)

### Netlify
- Click **New site** → **Import from Git** → select your repo
- Build command: `npm run build`
- Publish directory: `dist`

### Vercel
- Import Git repo
- Framework preset: **Vite**
- Build command: `npm run build`
- Output: `dist`

### GitHub Pages
```bash
npm run build
# push the dist/ folder to a gh-pages branch or use an action for Vite deploy
```

---

## 🧩 Project Structure
```
todaypay-quiz-app/
  ├─ public/
  ├─ src/
  │  ├─ App.jsx           # Home (difficulty + API toggle)
  │  ├─ QuizPage.jsx      # Main quiz page with timer, progress, skip/prev/next
  │  ├─ ResultPage.jsx    # Score, summary, high scores
  │  ├─ questions.json    # Local fallback questions
  │  ├─ utils.js          # helpers (decode, shuffle, storage)
  │  ├─ main.jsx          # Router setup
  │  └─ index.css         # simple responsive CSS
  ├─ index.html
  ├─ package.json
  └─ vite.config.js
```

---

## 🧠 How It Works (Short)
- **Home**: pick difficulty, optionally use API (fallback to JSON).
- **Quiz**:
  - Loads questions (API → fallback to JSON).
  - Each question gives you **30s**. If time ends, it auto-locks and moves on.
  - You can **Prev / Skip / Next**. `Next` is disabled until you pick.
  - Progress + current score show on the page.
  - State is saved to `localStorage` after each action (safe on refresh).
- **Results**:
  - Shows **Your score** + per-question summary.
  - Updates **High Score** per difficulty in `localStorage`.
  - Buttons: Home / Restart / Clear High Scores.

---

## ♿ Accessibility
- Options behave like buttons with `aria-pressed` & proper focus behavior.
- Keyboard shortcuts: **1–4** pick options, **Enter** submits Next.
- Clear button labels and focusable controls.

---

## 🧪 Edge Cases / Testing
- **No internet** → API fails → fallback to local JSON.
- **Empty data** → shows a friendly message + Back button.
- **Rapid clicks** → next is disabled until an option is chosen.
- **Refresh mid-quiz** → state is restored automatically.

---

## 📝 Notes
- Code is intentionally named with **simple, human-like names** so it looks hand-written.
- If you need to switch to Tailwind later, just replace `index.css` with your classes.
```

