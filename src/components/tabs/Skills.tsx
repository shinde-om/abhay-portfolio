"use client";

import { useMemo, useState } from "react";
import { profile, type Skill } from "@/data/profile";
import Sparkline from "../charts/Sparkline";
import { Delta, Section } from "../ui";

type SortKey = "name" | "level" | "since" | "change";

const change = (s: Skill) => s.history[s.history.length - 1] - s.history[0];

export default function Skills() {
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 }>({ key: "level", dir: -1 });

  // categories keep first-appearance order so colours stay stable
  const categories = useMemo(() => [...new Set(profile.skills.map((s) => s.category))], []);
  const catIndex = (c: string) => Math.min(categories.indexOf(c), 4);

  const alloc = useMemo(() => {
    const total = profile.skills.reduce((s, x) => s + x.level, 0) || 1;
    return categories.map((c) => {
      const sum = profile.skills.filter((s) => s.category === c).reduce((a, s) => a + s.level, 0);
      return { c, share: (sum / total) * 100 };
    });
  }, [categories]);

  const rows = useMemo(() => {
    const val = (s: Skill): string | number => (sort.key === "change" ? change(s) : sort.key === "name" ? s.name.toLowerCase() : s[sort.key]);
    return [...profile.skills].sort((a, b) => (val(a) > val(b) ? 1 : val(a) < val(b) ? -1 : 0) * sort.dir);
  }, [sort]);

  const th = (key: SortKey, label: string, num = false) => (
    <th className={num ? "num" : ""} aria-sort={sort.key === key ? (sort.dir === 1 ? "ascending" : "descending") : "none"}>
      <button className={`th-sort${sort.key === key ? " is-active" : ""}`} onClick={() => setSort((s) => ({ key, dir: s.key === key ? ((-s.dir) as 1 | -1) : num ? -1 : 1 }))}>
        {label}
        <span aria-hidden className="th-arrow">
          {sort.key === key ? (sort.dir === 1 ? "↑" : "↓") : ""}
        </span>
      </button>
    </th>
  );

  return (
    <div className="stack-lg">
      <Section title="Allocation">
        <div className="alloc" role="img" aria-label={alloc.map((a) => `${a.c} ${a.share.toFixed(0)}%`).join(", ")}>
          {alloc.map((a) => (
            <span key={a.c} className={`alloc-seg c-${catIndex(a.c)}`} style={{ width: `${a.share}%` }} title={`${a.c}: ${a.share.toFixed(1)}%`} />
          ))}
        </div>
        <ul className="alloc-legend">
          {alloc.map((a) => (
            <li key={a.c}>
              <span className={`dot c-${catIndex(a.c)}`} aria-hidden />
              <span>{a.c}</span>
              <span className="num">{a.share.toFixed(0)}%</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Holdings" aside={<span className="muted small">{profile.skills.length} skills · sortable</span>}>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                {th("name", "Skill")}
                {th("level", "Proficiency", true)}
                <th className="hide-sm">Trend</th>
                {th("since", "Since", true)}
                {th("change", "Growth", true)}
              </tr>
            </thead>
            <tbody>
              {rows.map((s) => (
                <tr key={s.name}>
                  <td>
                    <div className="strong">{s.name}</div>
                    <div className="muted small inline-icon">
                      <span className={`dot c-${catIndex(s.category)}`} aria-hidden /> {s.category}
                    </div>
                  </td>
                  <td className="num">
                    <div className="meter-cell">
                      <span className="meter hide-sm" aria-hidden>
                        <span style={{ width: `${s.level}%` }} />
                      </span>
                      <span>{s.level}</span>
                    </div>
                  </td>
                  <td className="hide-sm">
                    <Sparkline values={s.history} label={`${s.name} proficiency from ${s.history[0]} to ${s.level}`} />
                  </td>
                  <td className="num muted">{s.since}</td>
                  <td className="num">
                    <Delta value={change(s)} suffix=" pts" digits={0} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </div>
  );
}
