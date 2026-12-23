export function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatShortDate(date) {
  const value = new Date(`${date}T00:00:00`);
  const options = { month: "short", day: "2-digit" };

  if (value.getFullYear() !== new Date().getFullYear()) {
    options.year = "numeric";
  }

  return value.toLocaleDateString("en-US", options);
}
