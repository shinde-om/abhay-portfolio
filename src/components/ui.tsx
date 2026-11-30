import type { MilestoneKind } from "@/data/profile";

export const KIND_LABEL: Record<MilestoneKind, string> = {
  work: "Work",
  edu: "Academics",
  skill: "Skill / certification",
  award: "Award",
};

export function KindLegend() {
  return (
    <ul className="legend" aria-label="Milestone types">
      {(Object.keys(KIND_LABEL) as MilestoneKind[]).map((k) => (
        <li key={k}>
          <span className={`dot k-${k}`} aria-hidden />
          {KIND_LABEL[k]}
        </li>
      ))}
    </ul>
  );
}

export function Section({
  title,
  aside,
  children,
  className = "",
}: {
  title: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`section ${className}`}>
      <header className="section-head">
        <h2>{title}</h2>
        {aside}
      </header>
      {children}
    </section>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export function Delta({ value, suffix = "%", digits = 2, className = "" }: { value: number; suffix?: string; digits?: number; className?: string }) {
  const up = value >= 0;
  return (
    <span className={`delta ${up ? "up" : "down"} ${className}`}>
      <Icon name={up ? "up" : "down"} size={10} />
      {Math.abs(value).toFixed(digits)}
      {suffix}
    </span>
  );
}

type IconName = "search" | "sun" | "moon" | "arrow" | "up" | "down" | "mail" | "linkedin" |"file" | "external" | "chevron" | "check" | "clock" | "pin";

export function Icon({ name, size = 16 }: { name: IconName; size?: number }) {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (name) {
    case "search":
      return (
        <svg {...p}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      );
    case "sun":
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      );
    case "moon":
      return (
        <svg {...p}>
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...p}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case "up":
      return (
        <svg {...p} fill="currentColor" stroke="none">
          <path d="M12 5 21 19H3z" />
        </svg>
      );
    case "down":
      return (
        <svg {...p} fill="currentColor" stroke="none">
          <path d="M12 19 3 5h18z" />
        </svg>
      );
    case "mail":
      return (
        <svg {...p}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...p}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
        </svg>
      );
    case "file":
      return (
        <svg {...p}>
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5M12 12v6M9.5 15.5 12 18l2.5-2.5" />
        </svg>
      );
    case "external":
      return (
        <svg {...p}>
          <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
        </svg>
      );
    case "chevron":
      return (
        <svg {...p}>
          <path d="m9 6 6 6-6 6" />
        </svg>
      );
    case "check":
      return (
        <svg {...p}>
          <path d="m5 12 5 5L20 7" />
        </svg>
      );
    case "clock":
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case "pin":
      return (
        <svg {...p}>
          <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
  }
}
