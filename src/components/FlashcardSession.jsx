import { useState } from "react";

const PALETTE = {
  bg: "#0D0D14", card: "#13131F", cardBorder: "#1E1E30",
  accent: "#7C6AF7", accentLight: "#9D8FF8", accentDim: "#2A2450",
  gold: "#F5C842", goldDim: "#3A3010",
  green: "#34D399", greenDim: "#0D2E22",
  red: "#F87171", redDim: "#2E1414",
  text: "#E8E8F0", textMuted: "#8888AA", textDim: "#4A4A66",
};

export default function FlashcardSession({ dayData, progress, onMarkMastered, onMarkDifficult, onFlip, onComplete, onBack }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showMnemonic, setShowMnemonic] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const [done, setDone] = useState(false);

  const words = dayData.words;
  const word = words[currentIndex];
  const total = words.length;
  const isMastered = progress.masteredWords.includes(word.id);
  const isDifficult = progress.difficultWords.includes(word.id);

  const handleFlip = () => {
    if (!isFlipped) onFlip();
    setIsFlipped(f => !f);
    setShowMnemonic(false);
  };

  const next = (status) => {
    if (status === "mastered") onMarkMastered(word.id);
    if (status === "difficult") onMarkDifficult(word.id);
    if (currentIndex < total - 1) {
      setCurrentIndex(i => i + 1);
      setIsFlipped(false);
      setShowMnemonic(false);
      setCompletedCount(c => c + 1);
    } else {
      setDone(true);
    }
  };

  if (done) {
    return (
      <div style={{ minHeight: "100vh", background: PALETTE.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, fontFamily: "'DM Sans','Segoe UI',sans-serif" }}>
        <div style={{ fontSize: 72, marginBottom: 16 }}>🎉</div>
        <div style={{ fontSize: 28, fontWeight: 900, color: PALETTE.text, marginBottom: 8 }}>Day {dayData.day} Done!</div>
        <div style={{ fontSize: 15, color: PALETTE.textMuted, marginBottom: 32, textAlign: "center" }}>
          You've studied all {total} words.<br />Come back to take the quiz!
        </div>
        <div style={{ display: "flex", gap: 12, width: "100%", maxWidth: 360 }}>
          <button onClick={onBack} style={{ flex: 1, padding: "16px", borderRadius: 14, border: `1px solid ${PALETTE.cardBorder}`, background: "transparent", color: PALETTE.textMuted, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
            ← Back
          </button>
          <button onClick={onComplete} style={{ flex: 2, padding: "16px", borderRadius: 14, border: "none", background: PALETTE.accent, color: "#fff", fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
            Mark Complete ✓
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: PALETTE.bg, fontFamily: "'DM Sans','Segoe UI',sans-serif", maxWidth: 480, margin: "0 auto", padding: "24px 20px 40px" }}>
      {/* Top bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: PALETTE.textMuted, fontSize: 15, cursor: "pointer", padding: "8px 0" }}>
          ← Back
        </button>
        <div style={{ fontSize: 14, color: PALETTE.textMuted, fontWeight: 600 }}>
          {currentIndex + 1} / {total}
        </div>
        <div style={{ fontSize: 13, color: PALETTE.textDim }}>Day {dayData.day}</div>
      </div>

      {/* Progress */}
      <div style={{ background: "#1A1A2A", borderRadius: 8, height: 6, marginBottom: 28, overflow: "hidden" }}>
        <div style={{ width: `${((currentIndex) / total) * 100}%`, height: "100%", background: `linear-gradient(90deg, ${PALETTE.accent}, ${PALETTE.accentLight})`, borderRadius: 8, transition: "width 0.4s ease" }} />
      </div>

      {/* Flashcard */}
      <div
        onClick={handleFlip}
        style={{
          background: isFlipped
            ? `linear-gradient(135deg, #1A2840, #0F1C30)`
            : `linear-gradient(135deg, ${PALETTE.accentDim}, #1A0F30)`,
          border: `1px solid ${isFlipped ? "#2A4060" : PALETTE.accent}`,
          borderRadius: 24,
          padding: "40px 28px",
          minHeight: 260,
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
        <div style={{ position: "absolute", top: -50, right: -50, width: 160, height: 160, background: isFlipped ? "#2A4060" : PALETTE.accent, borderRadius: "50%", opacity: 0.08 }} />

        {!isFlipped ? (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: PALETTE.accentLight, letterSpacing: 2, marginBottom: 20 }}>WORD</div>
            <div style={{ fontSize: 36, fontWeight: 900, color: "#fff", marginBottom: 12, letterSpacing: "-0.5px" }}>{word.word}</div>
            <div style={{ fontSize: 13, color: PALETTE.textDim, background: "#1A1A2A", display: "inline-block", padding: "4px 12px", borderRadius: 20 }}>{word.type}</div>
            <div style={{ fontSize: 13, color: PALETTE.textDim, marginTop: 28 }}>Tap to reveal</div>
          </div>
        ) : (
          <div>
            <div style={{ fontSize: 18, fontWeight: 900, color: PALETTE.accentLight, marginBottom: 16 }}>{word.word}</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#5588AA", letterSpacing: 2, marginBottom: 8 }}>DEFINITION</div>
            <div style={{ fontSize: 17, color: PALETTE.text, lineHeight: 1.5, marginBottom: 18 }}>{word.definition}</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#558855", letterSpacing: 2, marginBottom: 8 }}>EXAMPLE</div>
            <div style={{ fontSize: 14, color: PALETTE.textMuted, lineHeight: 1.5, fontStyle: "italic" }}>{word.example}</div>
          </div>
        )}
      </div>

      {/* Mnemonic */}
      {isFlipped && (
        <button
          onClick={(e) => { e.stopPropagation(); setShowMnemonic(m => !m); }}
          style={{ width: "100%", padding: "12px", borderRadius: 12, border: `1px solid ${PALETTE.goldDim}`, background: showMnemonic ? PALETTE.goldDim : "transparent", color: PALETTE.gold, fontWeight: 600, fontSize: 13, cursor: "pointer", marginBottom: 14, textAlign: "left" }}
        >
          💡 {showMnemonic ? "Hide" : "Show"} Memory Trick
          {showMnemonic && <div style={{ fontSize: 13, color: "#D4A800", marginTop: 8, lineHeight: 1.5, fontWeight: 400 }}>{word.mnemonic}</div>}
        </button>
      )}

      {/* Status badges */}
      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        {isMastered && <span style={{ background: PALETTE.greenDim, color: PALETTE.green, fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 20 }}>⭐ Mastered</span>}
        {isDifficult && <span style={{ background: PALETTE.redDim, color: PALETTE.red, fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 20 }}>🔖 Review Later</span>}
      </div>

      {/* Action buttons */}
      <div style={{ display: "flex", gap: 10 }}>
        <button
          onClick={() => next("difficult")}
          style={{ flex: 1, padding: "14px 0", borderRadius: 14, border: `1px solid ${PALETTE.redDim}`, background: isDifficult ? PALETTE.redDim : "transparent", color: PALETTE.red, fontWeight: 700, fontSize: 14, cursor: "pointer" }}
        >
          🔖 Hard
        </button>
        <button
          onClick={() => next(null)}
          style={{ flex: 1, padding: "14px 0", borderRadius: 14, border: `1px solid ${PALETTE.cardBorder}`, background: PALETTE.card, color: PALETTE.textMuted, fontWeight: 700, fontSize: 14, cursor: "pointer" }}
        >
          → Next
        </button>
        <button
          onClick={() => next("mastered")}
          style={{ flex: 1, padding: "14px 0", borderRadius: 14, border: `1px solid ${PALETTE.greenDim}`, background: isMastered ? PALETTE.greenDim : "transparent", color: PALETTE.green, fontWeight: 700, fontSize: 14, cursor: "pointer" }}
        >
          ⭐ Got It!
        </button>
      </div>
    </div>
  );
}
