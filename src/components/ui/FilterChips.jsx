function FilterChips({ label, options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
      {options.map((option) => {
        const isActive = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={isActive}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              isActive
                ? "border-secondary/40 bg-primary/20 text-text"
                : "border-white/10 text-muted hover:bg-white/5 hover:text-text"
            }`}
          >
            {option.label}
            <span className="ml-1.5 tabular-nums text-muted">
              {option.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default FilterChips;
