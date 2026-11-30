"use client";

import { useMemo } from "react";
import { fmtMonth, pct } from "@/lib/series";
import ColumnChart from "../charts/ColumnChart";
import type { Market } from "../Site";
import { Delta, KIND_LABEL, Section } from "../ui";

export default function Timeline({ market }: { market: Market }) {
  const { series, milestones } = market;

  const annual = useMemo(() => {
    const years = [...new Set(series.map((p) => new Date(p.t).getUTCFullYear()))];
    return years.map((y) => {
      const pts = series.filter((p) => new Date(p.t).getUTCFullYear() === y);
      // start from the previous year's close when we have it
      const prev = series.filter((p) => new Date(p.t).getUTCFullYear() === y - 1).at(-1);
      const start = prev?.v ?? pts[0].v;
      const end = pts[pts.length - 1].v;
      const partial = !prev || y === new Date(series[series.length - 1].t).getUTCFullYear();
      return { label: partial ? `${y}*` : String(y), value: pct(start, end) };
    });
  }, [series]);

  const first = series[0];
  const last = series[series.length - 1];
  const years = (last.t - first.t) / (365.25 * 864e5);
  const cagr = (Math.pow(last.v / first.v, 1 / years) - 1) * 100;
  const hi = Math.max(...annual.map((a) => a.value), 0);
  const lo = Math.min(...annual.map((a) => a.value), 0);
  const step = 10;

  return (
    <div className="stack-lg">
      <Section title="Annual returns" aside={<span className="muted small">* partial year</span>}>
        <div className="kpis">
          <div>
            <span>Since listing</span>
            <strong className="up">+{pct(first.v, last.v).toFixed(1)}%</strong>
          </div>
          <div>
            <span>CAGR</span>
            <strong>{cagr.toFixed(1)}%</strong>
          </div>
          <div>
            <span>Milestones</span>
            <strong>{milestones.length}</strong>
          </div>
        </div>
        <ColumnChart
          data={annual}
          min={Math.floor(lo / step) * step}
          max={Math.ceil(hi / step) * step}
          tone="sign"
          format={(v) => `${v > 0 ? "+" : ""}${v.toFixed(0)}%`}
          labelWhen={() => true}
          ariaLabel={`Annual change in career index: ${annual.map((a) => `${a.label} ${a.value.toFixed(1)}%`).join(", ")}`}
        />
      </Section>

      <Section title="Milestones">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Event</th>
                <th className="num">Level</th>
                <th className="num">Change</th>
              </tr>
            </thead>
            <tbody>
              {[...milestones].reverse().map((m) => {
                const i = milestones.indexOf(m);
                const prev = i > 0 ? milestones[i - 1].value : m.value;
                return (
                  <tr key={m.t + m.label}>
                    <td className="nowrap muted">{fmtMonth(m.t)}</td>
                    <td>
                      <div>{m.label}</div>
                      <div className="muted small inline-icon">
                        <span className={`dot k-${m.kind}`} aria-hidden /> {KIND_LABEL[m.kind]}
                      </div>
                    </td>
                    <td className="num">{m.value.toFixed(0)}</td>
                    <td className="num">{i > 0 ? <Delta value={pct(prev, m.value)} digits={1} /> : <span className="muted">—</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>
    </div>
  );
}
