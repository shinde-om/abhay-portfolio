"use client";

import { useEffect, useRef, useState } from "react";
import { niceTicks } from "@/lib/series";

interface Datum {
  label: string;
  value: number;
}

interface Props {
  data: Datum[];
  /** Axis domain; columns grow from `baseline` (default: min, or 0 when min < 0) */
  min: number;
  max: number;
  height?: number;
  ariaLabel: string;
  format?: (v: number) => string;
  /** "sign" colours columns by positive/negative; "neutral" uses the brand tone */
  tone?: "sign" | "neutral";
  /** Which columns get a permanent value label (others show on hover) */
  labelWhen?: (d: Datum, i: number, all: Datum[]) => boolean;
}

/** Column chart: ≤24px columns, 4px rounded data-ends, square at the baseline. */
export default function ColumnChart({
  data,
  min,
  max,
  height = 220,
  ariaLabel,
  format = (v) => v.toFixed(1),
  tone = "neutral",
  labelWhen = (_d, i, all) => i === all.length - 1,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.floor(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const pad = { top: 26, right: 4, bottom: 26, left: 34 };
  const innerW = Math.max(0, width - pad.left - pad.right);
  const innerH = height - pad.top - pad.bottom;
  const band = data.length ? innerW / data.length : 0;
  const barW = Math.min(24, band * 0.55);
  const y = (v: number) => pad.top + (1 - (v - min) / (max - min || 1)) * innerH;
  const baseline = min < 0 ? 0 : min;
  const by = y(baseline);
  const ticks = niceTicks(min, max, 4);

  return (
    <div ref={ref} className="cc" style={{ height }} role="img" aria-label={ariaLabel}>
      {width > 0 && (
        <svg width={width} height={height}>
          {ticks.map((v) => (
            <g key={v}>
              <line x1={pad.left} x2={pad.left + innerW} y1={y(v)} y2={y(v)} className="cc-grid" />
              <text x={pad.left - 10} y={y(v)} dy="0.35em" textAnchor="end" className="pc-tick">
                {format(v)}
              </text>
            </g>
          ))}
          <line x1={pad.left} x2={pad.left + innerW} y1={by} y2={by} className="cc-axis" />
          {data.map((d, i) => {
            const cx = pad.left + band * i + band / 2;
            const neg = d.value < baseline;
            const top = Math.min(y(d.value), by);
            const bottom = Math.max(y(d.value), by);
            const h = bottom - top;
            const x0 = cx - barW / 2;
            const rr = Math.min(4, h, barW / 2);
            // round only the data-end (top for positive, bottom for negative)
            const path = neg
              ? `M${x0},${top}H${x0 + barW}V${bottom - rr}Q${x0 + barW},${bottom} ${x0 + barW - rr},${bottom}H${x0 + rr}Q${x0},${bottom} ${x0},${bottom - rr}Z`
              : `M${x0},${bottom}V${top + rr}Q${x0},${top} ${x0 + rr},${top}H${x0 + barW - rr}Q${x0 + barW},${top} ${x0 + barW},${top + rr}V${bottom}Z`;
            const cls = tone === "sign" ? (neg ? "cc-bar is-down" : "cc-bar is-up") : "cc-bar";
            const showLabel = hover === i || labelWhen(d, i, data);
            return (
              <g key={d.label} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}>
                <rect x={pad.left + band * i} y={pad.top} width={band} height={innerH} fill="transparent" />
                <path d={path} className={`${cls}${hover === i ? " is-hover" : ""}`} style={{ animationDelay: `${i * 40}ms` }} />
                {showLabel && (
                  <text x={cx} y={neg ? bottom + 15 : top - 8} textAnchor="middle" className="cc-val">
                    {format(d.value)}
                  </text>
                )}
                <text x={cx} y={height - 6} textAnchor="middle" className="pc-tick">
                  {d.label}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}
