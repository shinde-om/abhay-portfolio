"use client";

import { profile } from "@/data/profile";
import { duration, fmtMonth, parseDate } from "@/lib/series";
import { useToday } from "@/lib/now";
import { Section } from "../ui";

function totalExperience(now: number): string {
  const months = profile.experience
    .filter((e) => e.type !== "Leadership")
    .reduce((sum, e) => {
      const end = e.end ? parseDate(e.end) + 30 * 864e5 : now;
      return sum + (end - parseDate(e.start)) / (30.44 * 864e5);
    }, 0);
  return months >= 12 ? `${(months / 12).toFixed(1)} yrs` : `${Math.round(months)} mos`;
}

export default function Overview() {
  const today = useToday();
  const current = profile.experience.find((e) => e.end === null);
  const certsDone = profile.certifications.filter((c) => c.status === "Completed").length;
  const c = profile.consensus;

  const fundamentals: [string, string][] = [
    ["Current role", current ? current.role.split(" — ")[0] : "—"],
    ["Company", current?.company ?? "—"],
    ["Time in role", current ? duration(current.start, null, today) : "—"],
    ["Total experience", totalExperience(today)],
    ["Degree", profile.education[0] ? `${profile.education[0].degree}, ${profile.education[0].field}` : "—"],
    ["Academic grade", profile.education[0]?.grade ?? "—"],
    ["Certifications", `${certsDone} completed`],
    ["Projects", String(profile.projects.length)],
    ["Based in", profile.location],
    ["Listed since", fmtMonth(profile.milestones[0].date)],
  ];

  return (
    <div className="stack-lg">
      <Section title="About">
        <p className="about">{profile.summary}</p>
      </Section>

      <Section title="Fundamentals">
        <dl className="fundamentals">
          {fundamentals.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <div className="two-col">
        <Section title="Analyst view">
          <div className="analyst">
            <div className="analyst-ring" style={{ ["--p" as string]: c.buy }}>
              <div>
                <div className="analyst-pct">{c.buy}%</div>
                <div className="analyst-lbl">Buy</div>
              </div>
            </div>
            <div className="analyst-bars">
              {(
                [
                  ["Buy", c.buy, "up"],
                  ["Hold", c.hold, "neutral"],
                  ["Sell", c.sell, "down"],
                ] as const
              ).map(([label, v, tone]) => (
                <div className="analyst-row" key={label}>
                  <span>{label}</span>
                  <span className="analyst-track">
                    <span className={`analyst-fill t-${tone}`} style={{ width: `${v}%` }} />
                  </span>
                  <span className="num">{v}%</span>
                </div>
              ))}
            </div>
          </div>
          <p className="muted small">
            Consensus: <strong className="text">{c.rating}</strong>. {c.note}
          </p>
        </Section>

        <Section title="In the news">
          <ul className="news">
            {profile.news.slice(0, 5).map((n) => (
              <li key={n.date + n.headline}>
                <div className="news-meta">
                  <span>{n.tag.charAt(0) + n.tag.slice(1).toLowerCase()}</span>
                  <span aria-hidden>·</span>
                  <span>{fmtMonth(n.date)}</span>
                </div>
                <div className="news-head">{n.headline}</div>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </div>
  );
}
