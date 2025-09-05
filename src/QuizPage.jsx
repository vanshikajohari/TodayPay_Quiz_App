import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { decodeHtml, shuffle, saveState, loadState, clearState } from "./utils.js";
import localData from "./questions.json";

const TIME_LIMIT = 30; // seconds per question

export default function QuizPage() {
  const nav = useNavigate();
  const { state } = useLocation();
  const startLevel = state?.level || "easy";
  const tryApi = state?.useApi ?? true;

  const [level, setLevel] = useState(startLevel);
  const [questionList, setQuestionList] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [picked, setPicked] = useState(""); // selected option
  const [answers, setAnswers] = useState([]); // {q, picked, right}
  const [score, setScore] = useState(0);
  const [left, setLeft] = useState(TIME_LIMIT);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // restore state if refresh
  useEffect(() => {
    const st = loadState();
    if (st && st.level === startLevel) {
      setLevel(st.level);
      setQuestionList(st.questionList || []);
      setCurrentIdx(st.currentIdx || 0);
      setPicked(st.picked || "");
      setAnswers(st.answers || []);
      setScore(st.score || 0);
      setLeft(st.left ?? TIME_LIMIT);
      setLoading(false);
      return;
    }
    // else fetch questions now
    fetchQuestions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // save state on changes
  useEffect(() => {
    if (!loading) {
      saveState({ level, questionList, currentIdx, picked, answers, score, left });
    }
  }, [level, questionList, currentIdx, picked, answers, score, left, loading]);

  async function fetchQuestions() {
    setLoading(true);
    setError("");
    let list = [];
    if (tryApi) {
      try {
        const res = await fetch(`https://opentdb.com/api.php?amount=10&difficulty=${level}&type=multiple`, { cache: "no-store" });
        const json = await res.json();
        if (json?.results?.length) {
          list = json.results.map((it, idx) => {
            const q = decodeHtml(it.question);
            const correct = decodeHtml(it.correct_answer);
            const wrongs = it.incorrect_answers.map(i => decodeHtml(i));
            const options = shuffle([correct, ...wrongs]).slice(0,4);
            return { id: idx+1, question: q, options, answer: correct };
          });
        }
      } catch (e) {
        setError("Could not load from API. Using local data.");
      }
    }
    if (!list.length) {
      // fallback to local JSON (simple 5 items)
      list = localData;
    }
    setQuestionList(list);
    setLoading(false);
    setCurrentIdx(0);
    setPicked("");
    setAnswers([]);
    setScore(0);
    setLeft(TIME_LIMIT);
  }

  // timer
  useEffect(() => {
    if (loading || !questionList.length) return;
    if (left <= 0) {
      lockAndNext("Time Up"); // auto lock
      return;
    }
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left, loading, questionList.length]); // eslint-disable-line

  const currentQ = useMemo(() => questionList[currentIdx] || null, [questionList, currentIdx]);

  function pickOption(opt) {
    setPicked(opt);
  }

  function lockAndNext(fallbackText) {
    if (!currentQ) return;
    const chosen = picked || fallbackText || "Skipped";
    const isRight = chosen === currentQ.answer;
    const newScore = isRight ? score + 1 : score;
    const newAnswers = [
      ...answers.filter(a => a.q !== currentQ.question),
      { q: currentQ.question, picked: chosen, right: currentQ.answer }
    ];
    setAnswers(newAnswers);
    setScore(newScore);
    setPicked("");
    setLeft(TIME_LIMIT);

    if (currentIdx + 1 < questionList.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      clearState();
      nav("/results", { state: { answers: newAnswers, score: newScore, total: questionList.length, level } });
    }
  }

  function onNext() {
    if (!picked) return; // prevent without selection
    lockAndNext();
  }

  function onPrev() {
    if (currentIdx === 0) return;
    const prev = questionList[currentIdx - 1];
    const prevAns = answers.find(a => a.q === prev.question);
    setPicked(prevAns ? prevAns.picked : "");
    setCurrentIdx(currentIdx - 1);
    setLeft(TIME_LIMIT);
  }

  function onSkip() {
    lockAndNext("Skipped");
  }

  // keyboard: 1..4 to choose, Enter to Next
  useEffect(() => {
    function onKey(e) {
      if (!currentQ) return;
      if (e.key >= "1" && e.key <= "4") {
        const idx = parseInt(e.key, 10) - 1;
        const opt = currentQ.options[idx];
        if (opt) setPicked(opt);
      } else if (e.key === "Enter") {
        if (picked) onNext();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [currentQ, picked]); // eslint-disable-line

  if (loading) {
    return (
      <div className="container"><div className="card"><p>Loading questions...</p></div></div>
    );
  }

  if (!questionList.length) {
    return (
      <div className="container">
        <div className="card">
          <h2>No questions available</h2>
          <p className="meta">Please try again later.</p>
          <div className="row" style={{marginTop: 8}}>
            <button className="btn" onClick={() => nav("/")}>Back</button>
          </div>
        </div>
      </div>
    );
  }

  const progress = Math.round(((currentIdx + 1) / questionList.length) * 100);

  return (
    <div className="container">
      <div className="card fade-in" role="region" aria-label="Quiz card">
        <div className="row wrap" style={{justifyContent:"space-between", marginBottom: 8}}>
          <div className="meta">Level: <b>{level}</b></div>
          <div className="meta">Time left: <b>{left}s</b></div>
        </div>
        <div className="progress" aria-label={`Progress ${progress}%`} aria-valuemin={0} aria-valuemax={100}>
          <div style={{width: progress + "%"}} />
        </div>
        <h2>Question {currentIdx + 1} of {questionList.length}</h2>
        <p style={{marginTop: 8}}>{currentQ.question}</p>

        <div className="row v" style={{gap: 8, marginTop: 12}} role="group" aria-label="Options">
          {currentQ.options.map((opt, i) => (
            <button
              key={i}
              className="option"
              onClick={() => pickOption(opt)}
              aria-pressed={picked === opt}
              tabIndex={0}
            >
              <span className="small" style={{marginRight:8}}>{i+1}.</span> {opt}
            </button>
          ))}
        </div>

        <div className="row" style={{gap: 8, marginTop: 14}}>
          <button className="btn gray" onClick={onPrev} disabled={currentIdx===0} aria-label="Previous question">Previous</button>
          <button className="btn warn" onClick={onSkip} aria-label="Skip question">Skip</button>
          <button className="btn success" onClick={onNext} disabled={!picked} aria-label="Next question">
            {currentIdx + 1 === questionList.length ? "Finish" : "Next"}
          </button>
        </div>

        <p className="small" style={{marginTop: 8}}>Score so far: {score}</p>
      </div>
    </div>
  );
}
