"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { MilestoneKind } from "@/data/profile";
import { fmtDay, fmtMonth, niceTicks, type Point } from "@/lib/series";
import { KIND_LABEL } from "../ui";

export interface ChartMilestone {
  t: number;
  value: number;
  label: string;
  kind: MilestoneKind;
}

export interface Scrub {
  point: Point;
  milestone: ChartMilestone | null;
}

interface Props {
  series: Point[];
  milestones: ChartMilestone[];
  height?: number;
  ariaLabel: string;
  /** Changing this replays the draw-in animation */
  animateKey?: string;
  onScrub?: (s: Scrub | null) => void;
}

const PAD = { top: 30, right: 44, bottom: 26, left: 0 };

export default function PriceChart({ series, milestones, height = 340, ariaLabel, animateKey = "", onScrub }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const innerW = Math.max(0, width - PAD.left - PAD.right);
  const innerH = height - PAD.top - PAD.bottom;

  const geo = useMemo(() => {
    if (series.length < 2 || innerW <= 0) return null;
    const t0 = series[0].t;
    const t1 = series[series.length - 1].t;
    let lo = Infinity;
    let hi = -Infinity;
    for (const p of series) {
      lo = Math.min(lo, p.v);
      hi = Math.max(hi, p.v);
    }
    const padV = (hi - lo) * 0.08 || 1;
    lo -= padV;
    hi += padV;
    const x = (t: number) => PAD.left + ((t - t0) / (t1 - t0 || 1)) * innerW;
    const y = (v: number) => PAD.top + (1 - (v - lo) / (hi - lo)) * innerH;
    const line = series.map((p, i) => `${i ? "L" : "M"}${x(p.t).toFixed(1)},${y(p.v).toFixed(1)}`).join("");
    const area = `${line}L${x(t1).toFixed(1)},${PAD.top + innerH}L${x(t0).toFixed(1)},${PAD.top + innerH}Z`;
    const yTicks = niceTicks(lo, hi, 3).filter((v) => v > lo && v < hi);

    const spanYears = (t1 - t0) / (365.25 * 864e5);
    const stepM = spanYears > 2.5 ? 12 : spanYears > 1.2 ? 6 : spanYears > 0.6 ? 3 : 1;
    const xTicks: { t: number; label: string }[] = [];
    const d0 = new Date(t0);
    let cur = stepM === 12 ? Date.UTC(d0.getUTCFullYear() + 1, 0, 1) : Date.UTC(d0.getUTCFullYear(), d0.getUTCMonth() + 1, 1);
    while (cur < t1) {
      const cd = new Date(cur);
      if (stepM === 12 || cd.getUTCMonth() % stepM === 0) {
        xTicks.push({
          t: cur,
          label: stepM === 12 ? String(cd.getUTCFullYear()) : fmtMonth(cur).replace(/ \d\d(\d\d)$/, " ’$1"),
        });
      }
      cur = Date.UTC(cd.getUTCFullYear(), cd.getUTCMonth() + (stepM === 12 ? 12 : 1), 1);
    }
    return { t0, t1, x, y, line, area, yTicks, xTicks };
  }, [series, innerW, innerH]);

  const first = series[0]?.v ?? 0;
  const last = series[series.length - 1]?.v ?? 0;
  const tone = last >= first ? "up" : "down";
  const visibleMs = geo ? milestones.filter((m) => m.t >= geo.t0 && m.t <= geo.t1) : [];

  const hp = hover != null ? series[hover] : null;
  const nearMs =
    hp && geo
      ? visibleMs.reduce<ChartMilestone | null>((best, m) => {
          const dx = Math.abs(geo.x(m.t) - geo.x(hp.t));
          if (dx > 12) return best;
          if (!best || dx < Math.abs(geo.x(best.t) - geo.x(hp.t))) return m;
          return best;
        }, null)
      : null;
  const showPt: Point | null = nearMs ? { t: nearMs.t, v: nearMs.value } : hp;

  function update(idx: number | null) {
    setHover(idx);
    if (!onScrub) return;
    if (idx == null || !geo) return onScrub(null);
    const p = series[idx];
    const ms = visibleMs.reduce<ChartMilestone | null>((best, m) => {
      const dx = Math.abs(geo.x(m.t) - geo.x(p.t));
      if (dx > 12) return best;
      if (!best || dx < Math.abs(geo.x(best.t) - geo.x(p.t))) return m;
      return best;
    }, null);
    onScrub({ point: ms ? { t: ms.t, v: ms.value } : p, milestone: ms });
  }

  function idxAt(clientX: number) {
    if (!geo || !wrapRef.current) return null;
    const rect = wrapRef.current.getBoundingClientRect();
    const t = geo.t0 + ((clientX - rect.left - PAD.left) / innerW) * (geo.t1 - geo.t0);
    let a = 0;
    let b = series.length - 1;
    while (b - a > 1) {
      const mid = (a + b) >> 1;
      if (series[mid].t < t) a = mid;
      else b = mid;
    }
    return Math.abs(series[a].t - t) < Math.abs(series[b].t - t) ? a : b;
  }

  const cx = geo && showPt ? geo.x(showPt.t) : 0;
  const dateLabel = showPt ? (nearMs ? fmtMonth(nearMs.t) : fmtDay(showPt.t)) : "";

  return (
    <div
      ref={wrapRef}
      className={`pc tone-${tone}`}
      style={{ height }}
      role="img"
      aria-label={ariaLabel}
      tabIndex={0}
      onPointerMove={(e) => update(idxAt(e.clientX))}
      onPointerLeave={() => update(null)}
      onBlur={() => update(null)}
      onKeyDown={(e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        const dir = e.key === "ArrowRight" ? 1 : -1;
        const step = e.shiftKey ? 8 : 1;
        const next = Math.min(series.length - 1, Math.max(0, (hover ?? (dir > 0 ? -1 : series.length)) + dir * step));
        update(next);
      }}
    >
      {geo && (
        <svg width={width} height={height} className="pc-svg" key={animateKey}>
          <defs>
            <linearGradient id={`pc-fill-${tone}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" className="pc-stop" stopOpacity={0.14} />
              <stop offset="100%" className="pc-stop" stopOpacity={0} />
            </linearGradient>
          </defs>

          {/* reference line at the range's opening value */}
          <line x1={0} x2={PAD.left + innerW} y1={geo.y(first)} y2={geo.y(first)} className="pc-ref" />

          {geo.yTicks.map((v) => (
            <text key={v} x={width - 2} y={geo.y(v)} dy="0.35em" textAnchor="end" className="pc-tick">
              {v.toFixed(0)}
            </text>
          ))}
          {geo.xTicks.map((tk) => (
            <text key={tk.t} x={geo.x(tk.t)} y={height - 6} textAnchor="middle" className="pc-tick">
              {tk.label}
            </text>
          ))}

          <path d={geo.area} fill={`url(#pc-fill-${tone})`} className="pc-area" />
          <path d={geo.line} pathLength={1} className="pc-line" />

          {visibleMs.map((m) => (
            <circle
              key={m.t + m.label}
              cx={geo.x(m.t)}
              cy={geo.y(m.value)}
              r={nearMs === m ? 5.5 : 3.5}
              className={`pc-ms k-${m.kind}`}
            />
          ))}

          {/* last value marker */}
          {!showPt && <circle cx={geo.x(geo.t1)} cy={geo.y(last)} r={4} className="pc-dot" />}

          {showPt && (
            <g pointerEvents="none">
              <line x1={cx} x2={cx} y1={PAD.top - 6} y2={PAD.top + innerH} className="pc-cross" />
              <circle cx={cx} cy={geo.y(showPt.v)} r={5} className="pc-dot" />
              <text
                x={Math.min(Math.max(cx, 40), PAD.left + innerW - 40)}
                y={14}
                textAnchor="middle"
                className="pc-datelabel"
              >
                {dateLabel}
              </text>
            </g>
          )}
        </svg>
      )}

      {geo && nearMs && (
        <div
          className="pc-tip"
          style={{
            left: cx,
            top: Math.max(PAD.top, geo.y(nearMs.value) - 70),
            transform: cx > width * 0.62 ? "translateX(calc(-100% - 14px))" : "translateX(14px)",
          }}
        >
          <div className="pc-tip-kind">
            <span className={`dot k-${nearMs.kind}`} aria-hidden />
            {KIND_LABEL[nearMs.kind]}
          </div>
          <div className="pc-tip-label">{nearMs.label}</div>
        </div>
      )}
    </div>
  );
}
