import { useId } from "react";

/**
 * Brand mark: a geometric "A" with a green uptick — read it like a ticker, "A ▲".
 * The same artwork is used for the favicon (src/app/icon.svg) and the
 * home-screen icon (src/app/apple-icon.tsx); keep the three in sync.
 */
export const MARK_A = "M10 50 L24 14 H32 L46 50 H38 L34.5 41 H21.5 L18 50 Z M24.2 34 H31.8 L28 24.3 Z";
export const MARK_TICK = "M45 23 L50.5 13 L56 23 Z";

export default function LogoMark({ size = 30 }: { size?: number }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden className="logo-mark">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#202228" />
          <stop offset="1" stopColor="#0b0c0e" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#${id}-bg)`} />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="14.25" fill="none" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1.5" />
      <path d={MARK_A} fill="#f3f3f1" fillRule="evenodd" />
      <path d={MARK_TICK} fill="#22c993" />
    </svg>
  );
}
