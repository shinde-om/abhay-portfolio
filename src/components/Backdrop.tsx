/**
 * Decorative, infinitely looping vector background: a drifting grid plus
 * market-style lines that scroll sideways forever.
 *
 * Each line is a periodic function (sum of sines whose periods divide the tile
 * width), so translating it by exactly one tile is seamless — no jump.
 */

const TILE = 2000; // px width of one repeating segment
const TILES = 3; // drawn copies, so even very wide screens never see an edge
const H = 160; // viewBox height of each line

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function periodicPath(seed: number, amp: number): string {
  const rand = mulberry32(seed);
  // integer harmonics → every component repeats exactly once per TILE
  const harmonics = [2, 3, 5, 8, 13, 21, 34, 55].map((k) => ({
    k,
    a: (amp / Math.pow(k, 0.75)) * (0.6 + rand() * 0.8),
    p: rand() * Math.PI * 2,
  }));
  const pts: string[] = [];
  for (let x = 0; x <= TILE * TILES; x += 6) {
    let y = H / 2;
    for (const h of harmonics) y += h.a * Math.sin((2 * Math.PI * h.k * x) / TILE + h.p);
    pts.push(`${x},${y.toFixed(1)}`);
  }
  return `M${pts.join("L")}`;
}

const LINES = [
  // kept below the hero name/headline band so they never run through the title
  { top: "34%", seed: 11, amp: 34, dur: 140, tone: "accent", opacity: 0.55 },
  { top: "50%", seed: 23, amp: 26, dur: 95, tone: "neutral", opacity: 0.4 },
  { top: "64%", seed: 37, amp: 40, dur: 180, tone: "neutral", opacity: 0.3 },
  { top: "78%", seed: 53, amp: 22, dur: 120, tone: "accent", opacity: 0.3 },
].map((l) => ({ ...l, d: periodicPath(l.seed, l.amp) }));

export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden>
      <div className="bd-glow" />
      <div className="bd-grid" />
      {LINES.map((l) => (
        <svg
          key={l.seed}
          className={`bd-line bd-${l.tone}`}
          style={{ top: l.top, opacity: l.opacity, animationDuration: `${l.dur}s` }}
          width={TILE * TILES}
          height={H}
          viewBox={`0 0 ${TILE * TILES} ${H}`}
          preserveAspectRatio="none"
        >
          <path d={l.d} />
        </svg>
      ))}
    </div>
  );
}
