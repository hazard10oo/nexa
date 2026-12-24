function FilterDropdown({ label, allLabel, value, onChange, options }) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label={label}
      className="rounded-full border border-white/10 bg-card px-4 py-1.5 text-sm text-text focus:border-secondary/50 focus:outline-none"
    >
      <option value="All">{allLabel}</option>
      {options.map((option) => {
        const item =
          typeof option === "string"
            ? { value: option, label: option }
            : option;

        return (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        );
      })}
    </select>
  );
}

export default FilterDropdown;
