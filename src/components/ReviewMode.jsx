import { useState } from "react";

const PALETTE = {
  bg: "#0D0D14", card: "#13131F", cardBorder: "#1E1E30",
  accent: "#7C6AF7", accentLight: "#9D8FF8", accentDim: "#2A2450",
  gold: "#F5C842", green: "#34D399", greenDim: "#0D2E22",
  red: "#F87171", redDim: "#2E1414",
  text: "#E8E8F0", textMuted: "#8888AA", textDim: "#4A4A66",
};

export default function ReviewMode({ allDaySets, progress, onMarkMastered, onMarkDifficult, onBack }) {
  const { difficultWords, masteredWords } = progress;
  const [filter, setFilter] = useState("difficult"); // difficult | mastered | all
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const allWords = allDaySets.flatMap(s => s.words);

  const filteredWords = allWords.filter(w => {
    if (filter === "difficult") return difficultWords.includes(w.id);
    if (filter === "mastered") return masteredWords.includes(w.id);
    return true;
  });

  if (filteredWords.length === 0) {
    return (
      <div style={{ minHeight: "100vh", background: PALETTE.bg, fontFamily: "'DM Sans','Segoe UI',sans-serif", maxWidth: 480, margin: "0 auto", padding: "32px 20px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>
          {filter === "difficult" ? "🎉" : filter === "mastered" ? "📚" : "🌟"}
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, color: PALETTE.text, marginBottom: 8 }}>
          {filter === "difficult" ? "No difficult words!" : filter === "mastered" ? "No mastered words yet" : "No words found"}
        </div>
        <div style={{ fontSize: 14, color: PALETTE.textMuted, marginBottom: 28 }}>
          {filter === "difficult" ? "You haven't flagged any words yet. Mark words as 'Hard' during study sessions." : "Keep studying and mark words as 'Got It' to see them here."}
        </div>
        <button onClick={onBack} style={{ padding: "14px 32px", borderRadius: 14, border: "none", background: PALETTE.accent, color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
          ← Back
        </button>
      </div>
    );
  }

  const word = filteredWords[Math.min(currentIndex, filteredWords.length - 1)];
  const isMastered = masteredWords.includes(word.id);
  const isDifficult = difficultWords.includes(word.id);

  return (
    <div style={{ minHeight: "100vh", background: PALETTE.bg, fontFamily: "'DM Sans','Segoe UI',sans-serif", maxWidth: 480, margin: "0 auto", padding: "24px 20px 40px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: PALETTE.textMuted, fontSize: 15, cursor: "pointer" }}>← Back</button>
        <div style={{ fontSize: 14, color: PALETTE.textMuted }}>{currentIndex + 1}/{filteredWords.length}</div>
      </div>

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        {[["difficult", `🔖 Hard (${difficultWords.length})`], ["mastered", `⭐ Mastered (${masteredWords.length})`]].map(([f, label]) => (
          <button key={f} onClick={() => { setFilter(f); setCurrentIndex(0); setIsFlipped(false); }} style={{
            flex: 1, padding: "10px 0", borderRadius: 12, border: "none",
            background: filter === f ? (f === "difficult" ? PALETTE.redDim : PALETTE.greenDim) : PALETTE.card,
            color: filter === f ? (f === "difficult" ? PALETTE.red : PALETTE.green) : PALETTE.textMuted,
            fontWeight: 700, fontSize: 13, cursor: "pointer"
          }}>{label}</button>
        ))}
      </div>

      {/* Card */}
      <div
        onClick={() => setIsFlipped(f => !f)}
        style={{
          background: isFlipped ? "linear-gradient(135deg, #1A2840, #0F1C30)" : `linear-gradient(135deg, ${PALETTE.accentDim}, #1A0F30)`,
          border: `1px solid ${isFlipped ? "#2A4060" : PALETTE.accent}`,
          borderRadius: 24,
          padding: "40px 28px",
          minHeight: 240,
          cursor: "pointer",
          marginBottom: 16,
          display: "flex", flexDirection: "column", justifyContent: "center",
          transition: "all 0.3s",
          userSelect: "none",
        }}
      >
        {!isFlipped ? (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: PALETTE.accentLight, letterSpacing: 2, marginBottom: 16 }}>WORD</div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#fff", marginBottom: 8 }}>{word.word}</div>
            <div style={{ fontSize: 13, color: PALETTE.textDim }}>{word.type}</div>
            <div style={{ fontSize: 12, color: PALETTE.textDim, marginTop: 24 }}>Tap to flip</div>
          </div>
        ) : (
          <div>
            <div style={{ fontSize: 16, fontWeight: 900, color: PALETTE.accentLight, marginBottom: 14 }}>{word.word}</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#5588AA", letterSpacing: 2, marginBottom: 6 }}>DEFINITION</div>
            <div style={{ fontSize: 16, color: PALETTE.text, lineHeight: 1.5, marginBottom: 18 }}>{word.definition}</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#55AA88", letterSpacing: 2, marginBottom: 10 }}>SYNONYMS</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {(word.synonyms || [word.example]).map((syn) => (
                <span key={syn} style={{ background: "#0D2E22", color: "#34D399", fontSize: 13, fontWeight: 700, padding: "4px 12px", borderRadius: 20, border: "1px solid #1E4A30" }}>{syn}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        <button onClick={() => { onMarkDifficult(word.id); }} style={{ flex: 1, padding: "12px 0", borderRadius: 12, border: `1px solid ${isDifficult ? PALETTE.red : PALETTE.cardBorder}`, background: isDifficult ? PALETTE.redDim : "transparent", color: isDifficult ? PALETTE.red : PALETTE.textMuted, fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
          🔖 {isDifficult ? "Flagged" : "Flag"}
        </button>
        <button onClick={() => { onMarkMastered(word.id); }} style={{ flex: 1, padding: "12px 0", borderRadius: 12, border: `1px solid ${isMastered ? PALETTE.green : PALETTE.cardBorder}`, background: isMastered ? PALETTE.greenDim : "transparent", color: isMastered ? PALETTE.green : PALETTE.textMuted, fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
          ⭐ {isMastered ? "Mastered" : "Got it!"}
        </button>
      </div>

      {/* Navigation */}
      <div style={{ display: "flex", gap: 10 }}>
        <button
          onClick={() => { setCurrentIndex(i => Math.max(0, i - 1)); setIsFlipped(false); }}
          disabled={currentIndex === 0}
          style={{ flex: 1, padding: "14px 0", borderRadius: 14, border: `1px solid ${PALETTE.cardBorder}`, background: PALETTE.card, color: currentIndex === 0 ? PALETTE.textDim : PALETTE.textMuted, fontWeight: 700, fontSize: 14, cursor: currentIndex === 0 ? "default" : "pointer", opacity: currentIndex === 0 ? 0.4 : 1 }}
        >← Prev</button>
        <button
          onClick={() => { setCurrentIndex(i => Math.min(filteredWords.length - 1, i + 1)); setIsFlipped(false); }}
          disabled={currentIndex === filteredWords.length - 1}
          style={{ flex: 1, padding: "14px 0", borderRadius: 14, border: `1px solid ${PALETTE.cardBorder}`, background: PALETTE.card, color: currentIndex === filteredWords.length - 1 ? PALETTE.textDim : PALETTE.textMuted, fontWeight: 700, fontSize: 14, cursor: currentIndex === filteredWords.length - 1 ? "default" : "pointer", opacity: currentIndex === filteredWords.length - 1 ? 0.4 : 1 }}
        >Next →</button>
      </div>
    </div>
  );
}
