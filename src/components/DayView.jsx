import { useState } from "react";
import ConfirmModal from "./ConfirmModal";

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
  red: "#F87171",
  redDim: "#2E1414",
  text: "#E8E8F0",
  textMuted: "#8888AA",
  textDim: "#4A4A66",
};

export default function DayView({
  groupData,
  getPartProgress,
  isPartLocked,
  isDayComplete,
  onStudy,
  onTest,
  onResetDay,
  onBack,
}) {
  const [resetModalOpen, setResetModalOpen] = useState(false);

  const { day, parts } = groupData;
  const complete = isDayComplete(day);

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
          marginBottom: 28,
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
          ← Dashboard
        </button>
        <button
          onClick={() => setResetModalOpen(true)}
          style={{
            background: "none",
            border: `1px solid #3A1A1A`,
            borderRadius: 10,
            color: PALETTE.red,
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            padding: "6px 14px",
            fontFamily: "inherit",
          }}
        >
          Reset Day
        </button>
      </div>

      {/* Day title */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 30, fontWeight: 900, color: PALETTE.text }}>Day {day}</div>
        <div style={{ fontSize: 14, color: PALETTE.textMuted, marginTop: 6, lineHeight: 1.5 }}>
          {complete
            ? "✅ All parts complete! You can revisit any part below."
            : "Complete each test to unlock the next part."}
        </div>
      </div>

      <ConfirmModal
        isOpen={resetModalOpen}
        title={`Reset Day ${day}?`}
        message={`Are you sure you want to reset Day ${day}? All progress, scores, and unlocks for this day will be cleared.`}
        confirmLabel="Yes, Reset"
        onConfirm={() => { setResetModalOpen(false); onResetDay(); }}
        onCancel={() => setResetModalOpen(false)}
      />

      {/* Part cards */}
      {parts.map((p) => {
        const locked = isPartLocked(day, p.part);
        const pp = getPartProgress(day, p.part);
        const wordStart = (p.part - 1) * 10 + 1;
        const wordEnd = p.part * 10;

        return (
          <div
            key={p.part}
            style={{
              background: locked
                ? "#0F0F1A"
                : pp.testDone
                ? PALETTE.greenDim
                : pp.studied
                ? PALETTE.accentDim
                : PALETTE.card,
              border: `1px solid ${
                locked
                  ? PALETTE.cardBorder
                  : pp.testDone
                  ? "#1E4A30"
                  : pp.studied
                  ? PALETTE.accent
                  : PALETTE.cardBorder
              }`,
              borderRadius: 18,
              padding: "20px 18px",
              marginBottom: 14,
              opacity: locked ? 0.6 : 1,
              transition: "all 0.2s",
            }}
          >
            {/* Part header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: locked ? 0 : 16,
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 4,
                  }}
                >
                  <span style={{ fontSize: 17, fontWeight: 800, color: PALETTE.text }}>
                    Part {p.part}
                  </span>
                  {locked && (
                    <span style={{ fontSize: 11, color: PALETTE.textDim }}>
                      🔒 Complete Part {p.part - 1} test to unlock
                    </span>
                  )}
                  {!locked && pp.testDone && (
                    <span
                      style={{
                        fontSize: 11,
                        color: PALETTE.green,
                        fontWeight: 700,
                        background: PALETTE.greenDim,
                        padding: "2px 8px",
                        borderRadius: 10,
                        border: "1px solid #1E4A30",
                      }}
                    >
                      ✅ Test Done
                    </span>
                  )}
                  {!locked && !pp.testDone && pp.studied && (
                    <span
                      style={{
                        fontSize: 11,
                        color: PALETTE.accentLight,
                        background: PALETTE.accentDim,
                        padding: "2px 8px",
                        borderRadius: 10,
                      }}
                    >
                      📖 Studied
                    </span>
                  )}
                </div>
                <div style={{ fontSize: 12, color: PALETTE.textDim }}>
                  Words {wordStart}–{wordEnd} · 10 words
                </div>
              </div>

              {pp.testDone && pp.testScore !== null && (
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontSize: 22,
                      fontWeight: 800,
                      color:
                        pp.testScore >= 8
                          ? PALETTE.green
                          : pp.testScore >= 6
                          ? PALETTE.gold
                          : PALETTE.red,
                    }}
                  >
                    {pp.testScore}/10
                  </div>
                  <div style={{ fontSize: 10, color: PALETTE.textDim }}>last score</div>
                </div>
              )}
            </div>

            {/* Action buttons (only if unlocked) */}
            {!locked && (
              <div style={{ display: "flex", gap: 10 }}>
                <button
                  onClick={() => onStudy(p.part)}
                  style={{
                    flex: 1,
                    padding: "13px 0",
                    borderRadius: 12,
                    border: `1px solid ${pp.studied ? PALETTE.accent : PALETTE.cardBorder}`,
                    background: pp.studied ? PALETTE.accentDim : PALETTE.card,
                    color: pp.studied ? PALETTE.accentLight : PALETTE.textMuted,
                    fontWeight: 700,
                    fontSize: 13,
                    cursor: "pointer",
                  }}
                >
                  📖 {pp.studied ? "Review Cards" : "Study Cards"}
                </button>
                <button
                  onClick={() => onTest(p.part)}
                  style={{
                    flex: 1,
                    padding: "13px 0",
                    borderRadius: 12,
                    border: `1px solid ${pp.testDone ? "#1E4A30" : PALETTE.gold}`,
                    background: pp.testDone ? PALETTE.greenDim : "transparent",
                    color: pp.testDone ? PALETTE.green : PALETTE.gold,
                    fontWeight: 700,
                    fontSize: 13,
                    cursor: "pointer",
                  }}
                >
                  🎯 {pp.testDone ? "Retake Test" : "Take Test"}
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
