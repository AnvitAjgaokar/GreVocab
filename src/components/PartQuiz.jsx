import { useState } from "react";

const PALETTE = {
  bg: "#0D0D14",
  card: "#13131F",
  cardBorder: "#1E1E30",
  accent: "#7C6AF7",
  accentLight: "#9D8FF8",
  accentDim: "#2A2450",
  gold: "#F5C842",
  goldDim: "#3A3010",
  green: "#34D399",
  greenDim: "#0D2E22",
  red: "#F87171",
  redDim: "#2E1414",
  text: "#E8E8F0",
  textMuted: "#8888AA",
  textDim: "#4A4A66",
};

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function buildQuestions(words, allGroupWords) {
  return words.map((word, i) => {
    const useSynonymQ = i % 2 === 1; // alternate question types

    if (useSynonymQ && word.synonyms.length > 0) {
      const correct = word.synonyms[0];
      const pool = shuffle(
        allGroupWords
          .filter((w) => w.id !== word.id)
          .flatMap((w) => w.synonyms)
          .filter((s) => s !== correct)
      ).slice(0, 3);
      // If we can't get 3 unique distractors, fall back to meaning question
      if (pool.length === 3) {
        return {
          word,
          type: "synonym",
          prompt: `Which of the following is a synonym of`,
          correct,
          options: shuffle([correct, ...pool]),
        };
      }
    }

    // Meaning question (default)
    const correct = word.definition;
    const distractors = shuffle(allGroupWords.filter((w) => w.id !== word.id))
      .slice(0, 3)
      .map((w) => w.definition);
    return {
      word,
      type: "meaning",
      prompt: `What is the meaning of`,
      correct,
      options: shuffle([correct, ...distractors]),
    };
  });
}

export default function PartQuiz({ day, part, words, allGroupWords, onComplete, onBack }) {
  const [questions] = useState(() => buildQuestions(words, allGroupWords));
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [done, setDone] = useState(false);

  const total = questions.length;
  const q = questions[current];

  const handleSelect = (opt) => {
    if (answered) return;
    const isCorrect = opt === q.correct;
    setSelected(opt);
    setAnswered(true);
    if (isCorrect) setScore((s) => s + 1);
    setAnswers((a) => [
      ...a,
      { word: q.word.word, selected: opt, correct: q.correct, isCorrect },
    ]);
  };

  const handleNext = () => {
    if (current < total - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setDone(true);
    }
  };

  // Compute from answers array so it stays accurate across re-renders
  const finalScore = answers.filter((a) => a.isCorrect).length;
  const pct = done ? Math.round((finalScore / total) * 100) : 0;

  if (done) {
    const emoji = pct === 100 ? "🏆" : pct >= 80 ? "🎉" : pct >= 60 ? "👍" : "📚";
    const msg =
      pct === 100
        ? "Perfect score!"
        : pct >= 80
        ? "Great job!"
        : pct >= 60
        ? "Good effort — review the ones you missed."
        : "Keep studying — you'll get there!";

    return (
      <div
        style={{
          minHeight: "100vh",
          background: PALETTE.bg,
          color: PALETTE.text,
          fontFamily: "'DM Sans','Segoe UI',sans-serif",
          maxWidth: 480,
          margin: "0 auto",
          padding: "32px 20px 60px",
        }}
      >
        {/* Score summary */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 64, marginBottom: 12 }}>{emoji}</div>
          <div style={{ fontSize: 32, fontWeight: 900, marginBottom: 6 }}>
            {finalScore}/{total}
          </div>
          <div
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: pct >= 70 ? PALETTE.green : PALETTE.gold,
              marginBottom: 8,
            }}
          >
            {pct}%
          </div>
          <div style={{ fontSize: 14, color: PALETTE.textMuted }}>{msg}</div>
          <div style={{ fontSize: 13, color: PALETTE.textDim, marginTop: 6 }}>
            Day {day} · Part {part}
          </div>
        </div>

        {/* Answer review */}
        <div style={{ marginBottom: 24 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: PALETTE.textDim,
              letterSpacing: 1,
              marginBottom: 12,
            }}
          >
            REVIEW
          </div>
          {answers.map((a, i) => (
            <div
              key={i}
              style={{
                background: a.isCorrect ? PALETTE.greenDim : PALETTE.redDim,
                border: `1px solid ${a.isCorrect ? "#1E4A30" : "#4A1A1A"}`,
                borderRadius: 12,
                padding: "12px 16px",
                marginBottom: 8,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 800, color: PALETTE.text, fontSize: 15 }}>
                  {a.word}
                </span>
                <span style={{ fontSize: 16 }}>{a.isCorrect ? "✓" : "✗"}</span>
              </div>
              {!a.isCorrect && (
                <div style={{ fontSize: 12, color: PALETTE.textMuted, marginTop: 6, lineHeight: 1.4 }}>
                  <div style={{ color: PALETTE.red }}>
                    You:{" "}
                    {a.selected.length > 70 ? a.selected.slice(0, 70) + "…" : a.selected}
                  </div>
                  <div style={{ color: PALETTE.green, marginTop: 4 }}>
                    ✓ {a.correct.length > 70 ? a.correct.slice(0, 70) + "…" : a.correct}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <button
            onClick={() => onComplete(finalScore)}
            style={{
              padding: "16px",
              borderRadius: 14,
              border: "none",
              background: PALETTE.accent,
              color: "#fff",
              fontWeight: 800,
              fontSize: 15,
              cursor: "pointer",
            }}
          >
            ← Back to Day
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: PALETTE.bg,
        color: PALETTE.text,
        fontFamily: "'DM Sans','Segoe UI',sans-serif",
        maxWidth: 480,
        margin: "0 auto",
        padding: "24px 20px 40px",
      }}
    >
      {/* Top bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <button
          onClick={onBack}
          style={{
            background: "none",
            border: "none",
            color: PALETTE.textMuted,
            fontSize: 15,
            cursor: "pointer",
          }}
        >
          ← Back to Day
        </button>
        <div style={{ fontSize: 14, fontWeight: 700, color: PALETTE.gold }}>
          Score: {score}
        </div>
        <div style={{ fontSize: 14, color: PALETTE.textMuted }}>
          {current + 1}/{total}
        </div>
      </div>

      {/* Progress */}
      <div
        style={{
          background: "#1A1A2A",
          borderRadius: 8,
          height: 5,
          marginBottom: 24,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${(current / total) * 100}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${PALETTE.accent}, ${PALETTE.gold})`,
            borderRadius: 8,
            transition: "width 0.4s",
          }}
        />
      </div>

      {/* Part label */}
      <div
        style={{
          fontSize: 11,
          fontWeight: 700,
          color: PALETTE.textDim,
          letterSpacing: 1,
          marginBottom: 12,
        }}
      >
        DAY {day} · PART {part} · {q.type === "synonym" ? "SYNONYM" : "MEANING"} QUESTION
      </div>

      {/* Question card */}
      <div
        style={{
          background: PALETTE.accentDim,
          border: `1px solid ${PALETTE.accent}`,
          borderRadius: 20,
          padding: "28px 24px",
          marginBottom: 20,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: PALETTE.accentLight,
            letterSpacing: 1,
            marginBottom: 14,
          }}
        >
          {q.prompt.toUpperCase()}
        </div>
        <div style={{ fontSize: 34, fontWeight: 900, color: "#fff" }}>{q.word.word}</div>
        {q.type === "synonym" && (
          <div style={{ fontSize: 13, color: PALETTE.textDim, marginTop: 8 }}>
            Choose the closest synonym
          </div>
        )}
      </div>

      {/* Options */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          marginBottom: 20,
        }}
      >
        {q.options.map((opt, i) => {
          const isCorrect = opt === q.correct;
          const isSelected = opt === selected;
          let bg = PALETTE.card,
            borderColor = PALETTE.cardBorder,
            textColor = PALETTE.text;
          if (answered) {
            if (isCorrect) {
              bg = PALETTE.greenDim;
              borderColor = PALETTE.green;
              textColor = PALETTE.green;
            } else if (isSelected) {
              bg = PALETTE.redDim;
              borderColor = PALETTE.red;
              textColor = PALETTE.red;
            }
          } else if (isSelected) {
            bg = PALETTE.accentDim;
            borderColor = PALETTE.accent;
          }

          return (
            <button
              key={i}
              onClick={() => handleSelect(opt)}
              style={{
                padding: "14px 18px",
                borderRadius: 14,
                border: `1px solid ${borderColor}`,
                background: bg,
                color: textColor,
                fontWeight: answered && isCorrect ? 700 : 500,
                fontSize: 14,
                cursor: answered ? "default" : "pointer",
                textAlign: "left",
                lineHeight: 1.4,
                transition: "all 0.2s",
              }}
            >
              <span style={{ color: PALETTE.textDim, marginRight: 10, fontSize: 12 }}>
                {"ABCD"[i]}.
              </span>
              {opt}
              {answered && isCorrect && <span style={{ float: "right" }}>✓</span>}
              {answered && isSelected && !isCorrect && (
                <span style={{ float: "right" }}>✗</span>
              )}
            </button>
          );
        })}
      </div>

      {answered && (
        <button
          onClick={handleNext}
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: 14,
            border: "none",
            background: PALETTE.accent,
            color: "#fff",
            fontWeight: 800,
            fontSize: 15,
            cursor: "pointer",
          }}
        >
          {current < total - 1 ? "Next Question →" : "See Results 🏆"}
        </button>
      )}
    </div>
  );
}
