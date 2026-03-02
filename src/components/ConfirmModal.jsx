const PALETTE = {
  bg: "#0D0D14",
  card: "#13131F",
  cardBorder: "#1E1E30",
  accent: "#7C6AF7",
  red: "#F87171",
  redDim: "#2E1414",
  text: "#E8E8F0",
  textMuted: "#8888AA",
};

/**
 * Reusable confirmation modal.
 *
 * Props:
 *   isOpen       – boolean
 *   title        – string
 *   message      – string
 *   confirmLabel – string  (default "Confirm")
 *   onConfirm    – () => void
 *   onCancel     – () => void
 */
export default function ConfirmModal({
  isOpen,
  title,
  message,
  confirmLabel = "Confirm",
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <>
      <style>{`
        @keyframes _gre_overlay_in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes _gre_modal_in {
          from { opacity: 0; transform: scale(0.92) translateY(8px); }
          to   { opacity: 1; transform: scale(1)    translateY(0);   }
        }
      `}</style>

      {/* Overlay */}
      <div
        onClick={onCancel}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0, 0, 0, 0.72)",
          zIndex: 200,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 20px",
          animation: "_gre_overlay_in 0.18s ease",
        }}
      >
        {/* Modal card – stop propagation so clicks inside don't close */}
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            background: PALETTE.card,
            border: `1px solid ${PALETTE.cardBorder}`,
            borderRadius: 20,
            padding: "28px 24px",
            width: "100%",
            maxWidth: 360,
            animation: "_gre_modal_in 0.2s ease",
            fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
          }}
        >
          <div
            style={{
              fontSize: 17,
              fontWeight: 800,
              color: PALETTE.text,
              marginBottom: 10,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 14,
              color: PALETTE.textMuted,
              lineHeight: 1.55,
              marginBottom: 28,
            }}
          >
            {message}
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={onCancel}
              style={{
                flex: 1,
                padding: "13px 0",
                borderRadius: 12,
                border: `1px solid ${PALETTE.cardBorder}`,
                background: "transparent",
                color: PALETTE.textMuted,
                fontWeight: 700,
                fontSize: 14,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              style={{
                flex: 1,
                padding: "13px 0",
                borderRadius: 12,
                border: "none",
                background: PALETTE.redDim,
                color: PALETTE.red,
                fontWeight: 700,
                fontSize: 14,
                cursor: "pointer",
                fontFamily: "inherit",
                outline: `1px solid #4A1A1A`,
              }}
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
