const badgeStyles = {
  Planning: "bg-blue-500/15 text-blue-400",
  "In Progress": "bg-primary/15 text-highlight",
  Completed: "bg-green-500/15 text-green-400",
  "On Hold": "bg-amber-500/15 text-amber-400",
  "To Do": "bg-zinc-500/15 text-muted",
  Low: "bg-zinc-500/15 text-muted",
  Medium: "bg-amber-500/15 text-amber-400",
  High: "bg-red-500/15 text-red-400",
};

function StatusBadge({ label }) {
  const style = badgeStyles[label] ?? "bg-zinc-500/15 text-muted";

  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-medium ${style}`}
    >
      {label}
    </span>
  );
}

export default StatusBadge;
