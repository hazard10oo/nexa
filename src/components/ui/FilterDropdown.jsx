function FilterDropdown({ label, allLabel, value, onChange, options }) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label={label}
      className="rounded-lg border border-surface bg-card px-3 py-2 text-sm text-text focus:border-primary focus:outline-none"
    >
      <option value="All">{allLabel}</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

export default FilterDropdown;
