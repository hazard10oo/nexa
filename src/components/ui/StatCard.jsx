function StatCard({ title, value, icon: Icon, delta }) {
  return (
    <div className="card p-7 transition duration-200 hover:-translate-y-0.5 hover:border-secondary/30">
      <div className="flex items-start justify-between">
        <p className="text-sm text-muted">{title}</p>
        <div className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-secondary/20 bg-primary/15 text-highlight">
          <Icon size={18} />
        </div>
      </div>

      <div className="mt-5 flex items-end justify-between gap-3">
        <p className="text-4xl font-bold tabular-nums">{value}</p>
        {delta > 0 && (
          <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
            +{delta} this week
          </span>
        )}
      </div>
    </div>
  );
}

export default StatCard;
