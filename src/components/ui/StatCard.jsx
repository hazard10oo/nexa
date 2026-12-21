function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="rounded-xl border border-surface bg-card p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">{title}</p>
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-highlight">
          <Icon size={18} />
        </div>
      </div>
      <p className="mt-3 text-3xl font-semibold">{value}</p>
    </div>
  );
}

export default StatCard;
