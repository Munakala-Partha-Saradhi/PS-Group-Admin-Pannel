/**
 * ConfirmPopup — reusable confirmation modal
 *
 * Props:
 *   isOpen        — boolean
 *   onClose       — () => void
 *   onConfirm     — () => void
 *   isPending     — boolean (shows spinner on confirm btn)
 *
 *   icon          — JSX element (e.g. <AlertTriangle size={28} />)
 *   iconBg        — tailwind bg class  (e.g. "bg-red-50")
 *   iconColor     — tailwind text class (e.g. "text-red-500")
 *
 *   title         — string
 *   message       — string
 *
 *   infoCard      — optional { label, primary, secondary } for grey info box
 *
 *   confirmLabel  — string (default "Confirm")
 *   cancelLabel   — string (default "Go Back")
 *   confirmStyle  — tailwind classes for confirm button (default red)
 */
const ConfirmPopup = ({
  isOpen,
  onClose,
  onConfirm,
  isPending = false,

  icon,
  iconBg = "bg-gray-50",
  iconColor = "text-gray-500",

  title,
  message,

  infoCard,

  confirmLabel = "Confirm",
  cancelLabel = "Go Back",
  confirmStyle = "bg-red-500 hover:bg-red-600 text-white",
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 z-60 flex items-center justify-center px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 flex flex-col items-center text-center"
        style={{ animation: "popIn 0.2s cubic-bezier(0.34,1.56,0.64,1)" }}
      >
        {/* Icon */}
        {icon && (
          <div
            className={`w-14 h-14 rounded-full ${iconBg} flex items-center justify-center mb-4`}
          >
            <span className={iconColor}>{icon}</span>
          </div>
        )}

        {/* Title */}
        {title && (
          <h3 className="text-lg font-playfair font-bold text-gray-800 mb-1">
            {title}
          </h3>
        )}

        {/* Message */}
        {message && (
          <p className="text-sm text-gray-500 leading-relaxed mb-6">
            {message}
          </p>
        )}

        {/* Info card */}
        {infoCard && (
          <div className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 mb-6 text-left">
            {infoCard.label && (
              <p className="text-xs font-bold tracking-widest uppercase text-gray-400 mb-1">
                {infoCard.label}
              </p>
            )}
            {infoCard.primary && (
              <p className="text-sm font-semibold text-gray-700">
                {infoCard.primary}
              </p>
            )}
            {infoCard.secondary && (
              <p className="text-xs text-gray-400 mt-0.5">
                {infoCard.secondary}
              </p>
            )}
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-3 w-full">
          <button
            type="button"
            disabled={isPending}
            onClick={onClose}
            className="flex-1 py-3 border border-gray-300 text-gray-600 font-semibold
              rounded-xl text-sm hover:bg-gray-100 transition-colors disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            disabled={isPending}
            onClick={onConfirm}
            className={`flex-1 py-3 font-bold rounded-xl text-sm transition-colors
              disabled:opacity-70 flex items-center justify-center gap-2 ${confirmStyle}`}
          >
            {isPending ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              confirmLabel
            )}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes popIn {
          from { transform: scale(0.85); opacity: 0; }
          to   { transform: scale(1);    opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default ConfirmPopup;
