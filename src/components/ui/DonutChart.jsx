const SIZE = 200;
const STROKE = 14;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function DonutChart({ segments, total, label }) {
  const visibleSegments = segments.filter((segment) => segment.value > 0);
  const gap = visibleSegments.length > 1 ? STROKE + 8 : 0;

  const arcs = visibleSegments.map((segment, index) => {
    const length = (segment.value / total) * CIRCUMFERENCE;
    const start = visibleSegments
      .slice(0, index)
      .reduce((sum, item) => sum + (item.value / total) * CIRCUMFERENCE, 0);

    return {
      ...segment,
      dash: Math.max(length - gap, 0.01),
      offset: start + gap / 2,
    };
  });

  const description = segments
    .map((segment) => `${segment.value} ${segment.label}`)
    .join(", ");

  return (
    <div className="relative mx-auto h-48 w-48">
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="h-full w-full -rotate-90"
        role="img"
        aria-label={`${label}: ${description}`}
      >
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={STROKE}
        />

        {arcs.map((arc) => (
          <circle
            key={arc.label}
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke={arc.color}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={`${arc.dash} ${CIRCUMFERENCE - arc.dash}`}
            strokeDashoffset={-arc.offset}
          />
        ))}
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold tabular-nums">{total}</span>
        <span className="text-sm text-muted">{label}</span>
      </div>
    </div>
  );
}

export default DonutChart;
