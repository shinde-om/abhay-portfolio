"use client";

import { profile } from "@/data/profile";
import { fmtMonth } from "@/lib/series";
import ColumnChart from "../charts/ColumnChart";
import { Icon, Section, Tags } from "../ui";

export default function Academics() {
  const sems = profile.semesters;
  const avg = sems.reduce((s, x) => s + x.gpa, 0) / (sems.length || 1);
  const best = sems.reduce((a, b) => (b.gpa > a.gpa ? b : a), sems[0]);
  const trend = sems.length > 1 ? sems[sems.length - 1].gpa - sems[0].gpa : 0;
  const minAxis = Math.max(0, Math.floor(Math.min(...sems.map((s) => s.gpa)) - 2));

  return (
    <div className="stack-lg">
      <Section title="Education">
        <div className="edu-list">
          {profile.education.map((e) => (
            <article key={e.school + e.degree} className="edu">
              <div className="edu-top">
                <div>
                  <h3 className="edu-degree">
                    {e.degree} <span className="muted">· {e.field}</span>
                  </h3>
                  <div className="muted">{e.school}</div>
                </div>
                <div className="edu-right">
                  <div className="edu-grade">{e.grade}</div>
                  <div className="muted small">
                    {fmtMonth(e.start)} – {e.end ? fmtMonth(e.end) : "Present"}
                  </div>
                </div>
              </div>
              {e.highlights.length > 0 && (
                <ul className="bullets">
                  {e.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
              <Tags items={e.coursework} />
            </article>
          ))}
        </div>
      </Section>

      {sems.length > 0 && (
        <Section title="Semester performance" aside={<span className="muted small">Grade out of {profile.gradeScale}</span>}>
          <div className="kpis">
            <div>
              <span>Average</span>
              <strong>{avg.toFixed(2)}</strong>
            </div>
            <div>
              <span>Best</span>
              <strong>
                {best.gpa.toFixed(1)} <small className="muted">{best.term}</small>
              </strong>
            </div>
            <div>
              <span>First → last</span>
              <strong className={trend >= 0 ? "up" : "down"}>
                {trend >= 0 ? "+" : "−"}
                {Math.abs(trend).toFixed(1)}
              </strong>
            </div>
          </div>
          <ColumnChart
            data={sems.map((s) => ({ label: s.term.replace(/^Sem\s*/i, "S"), value: s.gpa }))}
            min={minAxis}
            max={profile.gradeScale}
            format={(v) => (Number.isInteger(v) ? String(v) : v.toFixed(1))}
            labelWhen={(d, i, all) => i === all.length - 1 || d.value === Math.max(...all.map((x) => x.value))}
            ariaLabel={`Semester grades: ${sems.map((s) => `${s.term} ${s.gpa}`).join(", ")}`}
          />
        </Section>
      )}

      <Section title="Certifications">
        <ul className="rows">
          {profile.certifications.map((c) => (
            <li key={c.name}>
              <div>
                <div className="strong">{c.name}</div>
                <div className="muted small">{c.issuer}</div>
              </div>
              <div className="rows-right">
                <span className="muted small">{fmtMonth(c.date)}</span>
                {c.status === "Completed" ? (
                  <span className="badge badge-up">
                    <Icon name="check" size={12} /> Completed
                  </span>
                ) : (
                  <span className="badge badge-neutral">
                    <Icon name="clock" size={12} /> In progress
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
