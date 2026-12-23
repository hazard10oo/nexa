function ProgressBar({ value }) {
  const isComplete = value === 100;

  return (
    <div className="flex items-center gap-3">
      <div
        className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            isComplete
              ? "bg-gradient-to-r from-emerald-500 to-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.4)]"
              : "bg-gradient-to-r from-primary to-secondary shadow-[0_0_10px_rgba(167,139,250,0.4)]"
          }`}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="w-10 text-right text-sm tabular-nums text-muted">
        {value}%
      </span>
    </div>
  );
}

export default ProgressBar;
