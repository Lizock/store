export default function WelcomeModal({ onClose }) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-plum/40 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close welcome message"
      />

      <div className="relative z-10 w-full max-w-sm rounded-2xl border-2 border-card-border bg-white p-8 text-center shadow-lift">
        <p className="mb-2 text-4xl" aria-hidden="true">
          🐾
        </p>
        <h2
          id="welcome-title"
          className="font-display text-2xl font-extrabold text-plum"
        >
          Welcome your new friend!
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="btn-surface-accent mt-6 rounded-2xl px-8 py-3 font-display text-sm font-bold shadow-soft"
        >
          OK
        </button>
      </div>
    </div>
  );
}
