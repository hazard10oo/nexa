function ErrorState({ message, onRetry }) {
  return (
    <div
      className="card flex flex-col items-center justify-center gap-4 border-red-500/30 py-16 text-center"
      role="alert"
    >
      <p className="max-w-sm text-sm text-red-400">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-secondary"
        >
          Retry
        </button>
      )}
    </div>
  );
}

export default ErrorState;
