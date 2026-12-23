const slate = { badge: "bg-slate-400/15 text-slate-300", dot: "bg-slate-400" };
const purple = { badge: "bg-primary/20 text-highlight", dot: "bg-secondary" };
const green = {
  badge: "bg-emerald-400/15 text-emerald-300",
  dot: "bg-emerald-400",
};
const amber = { badge: "bg-amber-400/15 text-amber-300", dot: "bg-amber-400" };
const red = { badge: "bg-red-400/15 text-red-300", dot: "bg-red-400" };

const badgeStyles = {
  Planning: slate,
  "In Progress": purple,
  Completed: green,
  "On Hold": amber,
  "To Do": slate,
  Low: slate,
  Medium: amber,
  High: red,
  API: slate,
  Local: purple,
};

function StatusBadge({ label }) {
  const style = badgeStyles[label] ?? slate;

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${style.badge}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}

export default StatusBadge;
