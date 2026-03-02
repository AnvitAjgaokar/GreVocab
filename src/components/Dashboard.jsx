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
  text: "#E8E8F0",
  textMuted: "#8888AA",
  textDim: "#4A4A66",
};

export default function Dashboard({
  groups,
  progress,
  isDayComplete,
  isDayLocked,
  isPartLocked,
  getPartProgress,
  onSelectDay,
  onReset,
}) {
  const [lockedClickDay, setLockedClickDay] = useState(null);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  const totalDays = groups.length;
  const totalParts = totalDays * 3;
  const doneParts = groups.reduce(
    (sum, g) => sum + [1, 2, 3].filter((p) => getPartProgress(g.day, p).testDone).length,
    0
  );
  const completedDays = groups.filter((g) => isDayComplete(g.day)).length;
  const overallPct = Math.round((doneParts / totalParts) * 100);

  const handleDayClick = (day) => {
    if (isDayLocked(day)) {
      setLockedClickDay(day);
    } else {
      setLockedClickDay(null);
      onSelectDay(day);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: PALETTE.bg,
        color: PALETTE.text,
        fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
        maxWidth: 480,
        margin: "0 auto",
        padding: "0 0 80px 0",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "32px 20px 24px",
          background: `linear-gradient(180deg, #111120 0%, ${PALETTE.bg} 100%)`,
        }}
      >
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: "-0.5px" }}>
            GRE <span style={{ color: PALETTE.accent }}>Vocab</span>
          </div>
          <div style={{ fontSize: 12, color: PALETTE.textDim, marginTop: 2 }}>
            Greg Mat Vocabulary Groups
          </div>
        </div>

        {/* Overall progress */}
        <div
          style={{
            background: PALETTE.card,
            borderRadius: 14,
            padding: "16px 18px",
            border: `1px solid ${PALETTE.cardBorder}`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: PALETTE.textMuted }}>Overall Progress</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: PALETTE.accentLight }}>
              {doneParts}/{totalParts} parts done
            </span>
          </div>
          <div style={{ background: "#1A1A2A", borderRadius: 8, height: 8, overflow: "hidden" }}>
            <div
              style={{
                width: `${overallPct}%`,
                height: "100%",
                background: `linear-gradient(90deg, ${PALETTE.accent}, ${PALETTE.accentLight})`,
                borderRadius: 8,
                transition: "width 0.8s ease",
              }}
            />
          </div>
          <div style={{ fontSize: 11, color: PALETTE.textDim, marginTop: 6 }}>
            {completedDays}/{totalDays} days complete · {totalDays * 30} total words
          </div>
        </div>
      </div>

      {/* Day cards */}
      <div style={{ padding: "0 20px" }}>
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: PALETTE.textDim,
            letterSpacing: 1,
            marginBottom: 14,
          }}
        >
          ALL DAYS
        </div>

        {groups.map((g) => {
          const locked = isDayLocked(g.day);
          const complete = isDayComplete(g.day);
          const inProgress =
            !locked &&
            [1, 2, 3].some((p) => {
              const pp = getPartProgress(g.day, p);
              return pp.studied || pp.testDone;
            });
          const showLockedMsg = lockedClickDay === g.day;

          return (
            <div key={g.day}>
              <div
                onClick={() => handleDayClick(g.day)}
                style={{
                  background: locked
                    ? "#0C0C14"
                    : complete
                    ? PALETTE.greenDim
                    : inProgress
                    ? PALETTE.accentDim
                    : PALETTE.card,
                  border: `1px solid ${
                    locked
                      ? "#191926"
                      : complete
                      ? "#1E4A30"
                      : inProgress
                      ? PALETTE.accent
                      : PALETTE.cardBorder
                  }`,
                  borderRadius: 16,
                  padding: "18px 20px",
                  marginBottom: showLockedMsg ? 0 : 12,
                  cursor: locked ? "default" : "pointer",
                  opacity: locked ? 0.5 : 1,
                  transition: "all 0.2s",
                }}
              >
                {/* Day header */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 14,
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      {locked && (
                        <span style={{ fontSize: 16 }}>🔒</span>
                      )}
                      <span
                        style={{
                          fontSize: 18,
                          fontWeight: 800,
                          color: locked ? PALETTE.textDim : PALETTE.text,
                        }}
                      >
                        Day {g.day}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, color: PALETTE.textDim, marginTop: 2 }}>
                      30 words · 3 parts
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    {complete && (
                      <span
                        style={{
                          background: PALETTE.green,
                          color: "#000",
                          fontSize: 10,
                          fontWeight: 800,
                          padding: "3px 10px",
                          borderRadius: 20,
                        }}
                      >
                        COMPLETE
                      </span>
                    )}
                    {!locked && !complete && inProgress && (
                      <span
                        style={{
                          background: PALETTE.accent,
                          color: "#fff",
                          fontSize: 10,
                          fontWeight: 800,
                          padding: "3px 10px",
                          borderRadius: 20,
                        }}
                      >
                        IN PROGRESS
                      </span>
                    )}
                  </div>
                </div>

                {/* Part indicators */}
                <div style={{ display: "flex", gap: 8 }}>
                  {[1, 2, 3].map((part) => {
                    const pp = getPartProgress(g.day, part);
                    const partLocked = isPartLocked(g.day, part);
                    const icon = locked
                      ? "🔒"
                      : partLocked
                      ? "🔒"
                      : pp.testDone
                      ? "✅"
                      : pp.studied
                      ? "📖"
                      : "○";
                    const labelColor = locked
                      ? PALETTE.textDim
                      : partLocked
                      ? PALETTE.textDim
                      : pp.testDone
                      ? PALETTE.green
                      : pp.studied
                      ? PALETTE.accentLight
                      : PALETTE.textMuted;

                    return (
                      <div
                        key={part}
                        style={{
                          flex: 1,
                          background:
                            locked || partLocked
                              ? "#111118"
                              : pp.testDone
                              ? PALETTE.greenDim
                              : pp.studied
                              ? PALETTE.accentDim
                              : "#1A1A2A",
                          border: `1px solid ${
                            locked || partLocked
                              ? PALETTE.cardBorder
                              : pp.testDone
                              ? "#1E4A30"
                              : pp.studied
                              ? PALETTE.accent
                              : PALETTE.cardBorder
                          }`,
                          borderRadius: 10,
                          padding: "8px 6px",
                          textAlign: "center",
                        }}
                      >
                        <div style={{ fontSize: 14, marginBottom: 2 }}>{icon}</div>
                        <div style={{ fontSize: 10, color: labelColor, fontWeight: 600 }}>
                          Part {part}
                        </div>
                        {!locked && pp.testDone && pp.testScore !== null && (
                          <div style={{ fontSize: 9, color: PALETTE.textDim, marginTop: 1 }}>
                            {pp.testScore}/10
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Inline locked message */}
              {showLockedMsg && (
                <div
                  style={{
                    background: "#14101E",
                    border: "1px solid #2A1A40",
                    borderTop: "none",
                    borderRadius: "0 0 12px 12px",
                    padding: "10px 16px",
                    marginBottom: 12,
                    fontSize: 13,
                    color: PALETTE.textMuted,
                  }}
                >
                  🔒 Complete Day {g.day - 1} first to unlock this day.
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Reset button */}
      <div style={{ padding: "8px 20px 0" }}>
        <button
          onClick={() => setResetModalOpen(true)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: 12,
            border: "1px solid #3A1A1A",
            background: "transparent",
            color: PALETTE.red,
            fontWeight: 600,
            fontSize: 13,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          🗑️ Reset All Progress
        </button>
      </div>

      <ConfirmModal
        isOpen={resetModalOpen}
        title="Reset All Progress?"
        message="All progress, scores, and unlocks across every day will be permanently cleared. This cannot be undone."
        confirmLabel="Yes, Reset"
        onConfirm={() => { setResetModalOpen(false); onReset(); }}
        onCancel={() => setResetModalOpen(false)}
      />
    </div>
  );
}
