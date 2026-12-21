function FormInput({ label, id, type = "text", error, options, ...props }) {
  const fieldClasses = `w-full rounded-lg border bg-surface px-3 py-2 text-sm text-text placeholder:text-muted focus:border-primary focus:outline-none ${
    error ? "border-red-500" : "border-white/10"
  }`;

  let field;

  if (type === "textarea") {
    field = (
      <textarea
        id={id}
        rows={3}
        aria-invalid={Boolean(error)}
        className={fieldClasses}
        {...props}
      />
    );
  } else if (type === "select") {
    field = (
      <select
        id={id}
        aria-invalid={Boolean(error)}
        className={fieldClasses}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  } else {
    field = (
      <input
        id={id}
        type={type}
        aria-invalid={Boolean(error)}
        className={fieldClasses}
        {...props}
      />
    );
  }

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {field}
      {error && (
        <p className="mt-1 text-xs text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default FormInput;
