import type { Milestone } from "@/data/profile";

export interface Point {
  t: number; // epoch ms
  v: number;
}

export function parseDate(d: string): number {
  const [y, m = "1", day = "1"] = d.split("-");
  return Date.UTC(Number(y), Number(m) - 1, Number(day));
}

/** Deterministic PRNG so the chart looks the same on server and client. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const WEEK = 7 * 24 * 3600 * 1000;

/**
 * Builds a weekly "career index" series that passes exactly through every
 * milestone, with smooth easing between them and optional market-like noise
 * that fades to zero at each milestone.
 */
export function buildSeries(milestones: Milestone[], volatility: number, seed = 7): Point[] {
  const ms = [...milestones]
    .map((m) => ({ ...m, t: parseDate(m.date) }))
    .sort((a, b) => a.t - b.t);
  if (ms.length === 0) return [];
  if (ms.length === 1) return [{ t: ms[0].t, v: ms[0].value }];

  const rand = mulberry32(seed);
  const out: Point[] = [];
  let walk = 0;

  for (let i = 0; i < ms.length - 1; i++) {
    const a = ms[i];
    const b = ms[i + 1];
    const steps = Math.max(1, Math.round((b.t - a.t) / WEEK));
    for (let s = 0; s < steps; s++) {
      const u = s / steps;
      const ease = u * u * (3 - 2 * u);
      const base = a.value + (b.value - a.value) * ease;
      walk = walk * 0.8 + (rand() - 0.5) * 2;
      const noise = walk * volatility * base * Math.sin(Math.PI * u);
      out.push({ t: a.t + (b.t - a.t) * u, v: Math.max(0, base + noise) });
    }
  }
  const last = ms[ms.length - 1];
  out.push({ t: last.t, v: last.value });
  return out;
}

export function niceTicks(min: number, max: number, count = 5): number[] {
  if (max === min) return [min];
  const span = max - min;
  const raw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = (norm >= 5 ? 10 : norm >= 2 ? 5 : norm >= 1 ? 2 : 1) * mag;
  const start = Math.ceil(min / step) * step;
  const ticks: number[] = [];
  for (let v = start; v <= max + 1e-9; v += step) ticks.push(Number(v.toFixed(6)));
  return ticks;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function fmtMonth(d: string | number, withYear = true): string {
  const t = typeof d === "number" ? d : parseDate(d);
  const date = new Date(t);
  const m = MONTHS[date.getUTCMonth()];
  return withYear ? `${m} ${date.getUTCFullYear()}` : m;
}

export function fmtDay(t: number): string {
  const d = new Date(t);
  return `${String(d.getUTCDate()).padStart(2, "0")} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** "2 yrs 3 mos" between two YYYY-MM dates (end null = today). */
export function duration(start: string, end: string | null, now: number): string {
  const s = new Date(parseDate(start));
  const e = end ? new Date(parseDate(end)) : new Date(now);
  let months = (e.getUTCFullYear() - s.getUTCFullYear()) * 12 + (e.getUTCMonth() - s.getUTCMonth());
  if (end) months += 1; // inclusive of the end month
  months = Math.max(1, months);
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m) parts.push(`${m} mo${m > 1 ? "s" : ""}`);
  return parts.join(" ");
}

export function pct(a: number, b: number): number {
  return a === 0 ? 0 : ((b - a) / a) * 100;
}

export function signed(n: number, digits = 2): string {
  return `${n >= 0 ? "+" : "−"}${Math.abs(n).toFixed(digits)}`;
}
