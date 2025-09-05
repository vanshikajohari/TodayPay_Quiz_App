# Architecture & Design (Short)

This is a straightforward, hand-written React app designed to be easy to read and extend.

## Components
- **App.jsx**: Landing page. Lets user choose difficulty and whether to use API. Navigates to `/quiz` with that state.
- **QuizPage.jsx**: Core quiz logic (timer, navigation, progress, persistence). Fetches questions (API → fallback JSON). Stores state in localStorage.
- **ResultPage.jsx**: Shows score, per-question summary. Updates and displays high scores in localStorage.
- **utils.js**: Small helper functions for decoding HTML entities, shuffling options, and storage helpers.
- **questions.json**: Local source of 5 simple questions for offline/demo mode.

## State Flow
1. **Load**: On entering `/quiz`, it tries to restore saved state. If none, it fetches questions.
2. **Answering**: User picks an option → `Next` locks answer, updates score, moves forward.
3. **Timer**: 30s countdown per question with `useEffect`. If it hits 0, the question auto-locks as “Time Up” (treated as wrong) and moves to the next.
4. **Results**: After last question, navigates to `/results` with `{ score, total, answers, level }`.
5. **Restart**: From results, user can go Home or Restart which sends them back to `/quiz` fresh.

## Data Normalization (API)
- Open Trivia DB returns HTML-encoded strings; we decode them.
- Options are shuffled so correct answer isn’t always at the same index.
- Each normalized item: `{ id, question, options[4], answer }`

## Persistence
- Quiz progress (level, list, index, selected, answers, score, remaining time) is saved to `localStorage` after every change. On refresh, the quiz restores state.
- High score per difficulty is saved under a separate key.

## Accessibility + UX
- Buttons and options have ARIA attributes and keyboard support (1–4, Enter).
- Simple, responsive CSS; progress bar; small animations; clear affordances.
