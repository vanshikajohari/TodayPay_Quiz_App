# TodayPay Quiz App

A responsive and user-friendly quiz application built with React.  
The project was developed as part of the TodayPay assignment and demonstrates use of modern React features, routing, API integration, state persistence, and accessibility practices.

---

## Features
- React functional components with hooks (`useState`, `useEffect`)  
- Client-side routing with React Router  
  - `/` → Home (difficulty selection, API toggle)  
  - `/quiz` → Quiz interface  
  - `/results` → Results and score summary  
- Questions are loaded from the **Open Trivia DB API** with a fallback to a local `questions.json` file  
- Quiz functionality:  
  - One question at a time (four options each)  
  - **Next / Previous / Skip / Finish** navigation  
  - **30-second timer** per question with auto-lock on timeout  
- Score tracking and detailed result summary (selected vs correct answers)  
- Progress indicator with progress bar  
- Difficulty levels: Easy / Medium / Hard  
- High score tracking stored in `localStorage`  
- Quiz state persistence on page refresh  
- Mobile-responsive layout with clean CSS  
- Accessibility support: keyboard navigation, ARIA attributes, and focus management  

---

## Installation and Local Setup
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open the localhost URL shown in the terminal
