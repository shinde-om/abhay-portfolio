interface Props {
  values: number[];
  width?: number;
  height?: number;
  label: string;
}

/** Tiny trend line. Colour follows direction (first → last). */
export default function Sparkline({ values, width = 96, height = 28, label }: Props) {
  if (values.length < 2) return null;
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const p = 3;
  const x = (i: number) => p + (i / (values.length - 1)) * (width - p * 2);
  const y = (v: number) => p + (1 - (v - lo) / (hi - lo || 1)) * (height - p * 2);
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
  const up = values[values.length - 1] >= values[0];
  const color = up ? "var(--up)" : "var(--down)";
  return (
    <svg width={width} height={height} role="img" aria-label={label} className="spark">
      <path d={d} fill="none" stroke={color} strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x(values.length - 1)} cy={y(values[values.length - 1])} r={2.5} fill={color} />
    </svg>
  );
}
