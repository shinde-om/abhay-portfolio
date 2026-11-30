"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { duration, fmtMonth } from "@/lib/series";
import { useToday } from "@/lib/now";
import { Icon, Section, Tags } from "../ui";

export default function Experience() {
  const [open, setOpen] = useState<number | null>(0);
  const today = useToday();

  return (
    <Section title="Experience" aside={<span className="muted small">{profile.experience.length} positions</span>}>
      <ol className="positions">
        {profile.experience.map((r, i) => {
          const isOpen = open === i;
          return (
            <li key={r.company + r.role} className={`position${isOpen ? " is-open" : ""}`}>
              <button className="position-row" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
                <span className="logo-tile" aria-hidden>
                  {r.company
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join("")}
                </span>
                <span className="position-main">
                  <span className="position-role">{r.role}</span>
                  <span className="position-co">
                    {r.company} · {r.type}
                  </span>
                </span>
                <span className="position-dates">
                  <span>
                    {fmtMonth(r.start)} – {r.end ? fmtMonth(r.end) : "Present"}
                  </span>
                  <span className="muted">{duration(r.start, r.end, today)}</span>
                </span>
                <span className="position-metric">
                  {r.metric && (
                    <>
                      <span className="position-metric-val">{r.metric.value}</span>
                      <span className="muted">{r.metric.label}</span>
                    </>
                  )}
                </span>
                <span className="position-chev" aria-hidden>
                  <Icon name="chevron" size={16} />
                </span>
              </button>
              {isOpen && (
                <div className="position-body">
                  <p>{r.summary}</p>
                  <ul className="bullets">
                    {r.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <div className="position-foot">
                    <Tags items={r.tags} />
                    <span className="muted small inline-icon">
                      <Icon name="pin" size={13} /> {r.location}
                    </span>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
