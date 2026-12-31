export default function Sparkline({ data }) {
  if (!data || data.length < 2) {
    return (
      <div className="sparkline-empty">
        <span>WPM curve will appear as you type</span>
      </div>
    );
  }

  const width = 220;
  const height = 42;
  const padding = 4;
  const maxVal = Math.max(...data, 40);
  const minVal = Math.min(...data, 0);
  const range = maxVal - minVal || 1;

  const points = data
    .map((val, idx) => {
      const x = padding + (idx / (data.length - 1)) * (width - padding * 2);
      const y = height - padding - ((val - minVal) / range) * (height - padding * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const areaPoints = `${padding},${height - padding} ${points} ${width - padding},${height - padding}`;

  return (
    <svg
      className="sparkline-svg"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      aria-label="Live WPM trend"
    >
      <defs>
        <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(217, 56, 30, 0.22)" />
          <stop offset="100%" stopColor="rgba(217, 56, 30, 0.0)" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill="url(#sparkGrad)" />
      <polyline
        fill="none"
        stroke="var(--accent-vermilion)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}
