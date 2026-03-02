import { useState } from "react";

const PALETTE = {
  bg: "#0D0D14",
  card: "#13131F",
  cardBorder: "#1E1E30",
  accent: "#7C6AF7",
  accentLight: "#9D8FF8",
  accentDim: "#2A2450",
  gold: "#F5C842",
  green: "#34D399",
  greenDim: "#0D2E22",
  text: "#E8E8F0",
  textMuted: "#8888AA",
  textDim: "#4A4A66",
};

export default function StudyPart({ day, part, words, onComplete, onTakeTest, onBack }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [seenAll, setSeenAll] = useState(false);

  const total = words.length;
  const word = words[index];

  const goNext = () => {
    if (index < total - 1) {
      setIndex((i) => i + 1);
      setFlipped(false);
    } else {
      setSeenAll(true);
    }
  };

  const goPrev = () => {
    if (index > 0) {
      setIndex((i) => i - 1);
      setFlipped(false);
    }
  };

  // After seeing all cards
  if (seenAll) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: PALETTE.bg,
          color: PALETTE.text,
          fontFamily: "'DM Sans','Segoe UI',sans-serif",
          maxWidth: 480,
          margin: "0 auto",
          padding: "24px 20px 60px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ fontSize: 64, marginBottom: 16 }}>📚</div>
        <div style={{ fontSize: 26, fontWeight: 900, color: PALETTE.text, marginBottom: 8 }}>
          Part {part} Reviewed!
        </div>
        <div
          style={{
            fontSize: 15,
            color: PALETTE.textMuted,
            marginBottom: 36,
            textAlign: "center",
            lineHeight: 1.5,
          }}
        >
          You've gone through all {total} words in Part {part}.
          <br />
          Take the test when you're ready.
        </div>
        <div
          style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%", maxWidth: 360 }}
        >
          <button
            onClick={onTakeTest}
            style={{
              padding: "16px",
              borderRadius: 14,
              border: "none",
              background: PALETTE.accent,
              color: "#fff",
              fontWeight: 800,
              fontSize: 16,
              cursor: "pointer",
            }}
          >
            🎯 Take Test Now
          </button>
          <button
            onClick={onComplete}
            style={{
              padding: "14px",
              borderRadius: 14,
              border: `1px solid ${PALETTE.cardBorder}`,
              background: "transparent",
              color: PALETTE.textMuted,
              fontWeight: 700,
              fontSize: 14,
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
        padding: "24px 20px 60px",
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
            padding: "8px 0",
          }}
        >
          ← Back to Day
        </button>
        <div style={{ fontSize: 13, color: PALETTE.textMuted, fontWeight: 600 }}>
          {index + 1} / {total}
        </div>
        <div style={{ fontSize: 12, color: PALETTE.textDim }}>
          Day {day} · Part {part}
        </div>
      </div>

      {/* Progress bar */}
      <div
        style={{
          background: "#1A1A2A",
          borderRadius: 8,
          height: 5,
          marginBottom: 28,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${((index + 1) / total) * 100}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${PALETTE.accent}, ${PALETTE.accentLight})`,
            borderRadius: 8,
            transition: "width 0.4s ease",
          }}
        />
      </div>

      {/* Flashcard */}
      <div
        onClick={() => setFlipped((f) => !f)}
        style={{
          background: flipped
            ? "linear-gradient(135deg, #1A2840, #0F1C30)"
            : `linear-gradient(135deg, ${PALETTE.accentDim}, #1A0F30)`,
          border: `1px solid ${flipped ? "#2A4060" : PALETTE.accent}`,
          borderRadius: 24,
          padding: "40px 28px",
          minHeight: 300,
          cursor: "pointer",
          marginBottom: 20,
          position: "relative",
          overflow: "hidden",
          transition: "all 0.3s ease",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          userSelect: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -50,
            right: -50,
            width: 160,
            height: 160,
            background: flipped ? "#2A4060" : PALETTE.accent,
            borderRadius: "50%",
            opacity: 0.07,
          }}
        />

        {!flipped ? (
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: PALETTE.accentLight,
                letterSpacing: 2,
                marginBottom: 20,
              }}
            >
              WORD
            </div>
            <div
              style={{
                fontSize: 38,
                fontWeight: 900,
                color: "#fff",
                marginBottom: 12,
                letterSpacing: "-0.5px",
              }}
            >
              {word.word}
            </div>
            <div style={{ fontSize: 13, color: PALETTE.textDim, marginTop: 28 }}>
              Tap to reveal definition
            </div>
          </div>
        ) : (
          <div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 900,
                color: PALETTE.accentLight,
                marginBottom: 20,
              }}
            >
              {word.word}
            </div>
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: "#5588AA",
                letterSpacing: 2,
                marginBottom: 8,
              }}
            >
              DEFINITION
            </div>
            <div
              style={{
                fontSize: 17,
                color: PALETTE.text,
                lineHeight: 1.55,
                marginBottom: 24,
              }}
            >
              {word.definition}
            </div>
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: "#55AA88",
                letterSpacing: 2,
                marginBottom: 10,
              }}
            >
              SYNONYMS
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {word.synonyms.map((syn) => (
                <span
                  key={syn}
                  style={{
                    background: PALETTE.greenDim,
                    color: PALETTE.green,
                    fontSize: 13,
                    fontWeight: 700,
                    padding: "5px 14px",
                    borderRadius: 20,
                    border: "1px solid #1E4A30",
                  }}
                >
                  {syn}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Navigation buttons */}
      <div style={{ display: "flex", gap: 10 }}>
        <button
          onClick={goPrev}
          disabled={index === 0}
          style={{
            flex: 1,
            padding: "14px 0",
            borderRadius: 14,
            border: `1px solid ${PALETTE.cardBorder}`,
            background: PALETTE.card,
            color: index === 0 ? PALETTE.textDim : PALETTE.textMuted,
            fontWeight: 700,
            fontSize: 14,
            cursor: index === 0 ? "default" : "pointer",
            opacity: index === 0 ? 0.4 : 1,
          }}
        >
          ← Prev
        </button>
        <button
          onClick={goNext}
          style={{
            flex: 2,
            padding: "14px 0",
            borderRadius: 14,
            border: "none",
            background: index === total - 1 ? PALETTE.accent : PALETTE.accentDim,
            color: "#fff",
            fontWeight: 700,
            fontSize: 14,
            cursor: "pointer",
          }}
        >
          {index === total - 1 ? "Done →" : "Next →"}
        </button>
      </div>
    </div>
  );
}
