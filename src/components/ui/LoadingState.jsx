function LoadingState({ message = "Loading..." }) {
  return (
    <div
      className="card flex flex-col items-center justify-center gap-3 py-16"
      role="status"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/10 border-t-secondary" />
      <p className="text-sm text-muted">{message}</p>
    </div>
  );
}

export default LoadingState;
