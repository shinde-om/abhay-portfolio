"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { buildSeries, fmtDay, fmtMonth, parseDate, pct, type Point } from "@/lib/series";
import { useToday } from "@/lib/now";
import { TABS, type TabId } from "./nav";
import PriceChart, { type ChartMilestone, type Scrub } from "./charts/PriceChart";
import Backdrop from "./Backdrop";
import CommandPalette from "./CommandPalette";
import OrderCard from "./OrderCard";
import ThemeToggle from "./ThemeToggle";
import { Icon, KindLegend } from "./ui";
import MarketStrip from "./MarketStrip";
import LogoMark from "./LogoMark";
import Overview from "./tabs/Overview";
import Experience from "./tabs/Experience";
import Academics from "./tabs/Academics";
import Skills from "./tabs/Skills";
import Projects from "./tabs/Projects";
import Timeline from "./tabs/Timeline";
import Contact from "./tabs/Contact";

export interface Market {
  series: Point[];
  milestones: ChartMilestone[];
}

const RANGES = [
  { id: "6M", months: 6 },
  { id: "1Y", months: 12 },
  { id: "3Y", months: 36 },
  { id: "All", months: Infinity },
] as const;
type RangeId = (typeof RANGES)[number]["id"];

export default function Site() {
  const [tab, setTab] = useState<TabId>("overview");
  const [range, setRange] = useState<RangeId>("All");
  const [scrub, setScrub] = useState<Scrub | null>(null);
  const [palette, setPalette] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);
  const year = new Date(useToday()).getUTCFullYear();

  const market: Market = useMemo(() => {
    const series = buildSeries(profile.milestones, profile.chartVolatility);
    const milestones = profile.milestones
      .map((m) => ({ t: parseDate(m.date), value: m.value, label: m.label, kind: m.kind }))
      .sort((a, b) => a.t - b.t);
    return { series, milestones };
  }, []);

  const view = useMemo(() => {
    const months = RANGES.find((r) => r.id === range)!.months;
    const end = market.series[market.series.length - 1].t;
    const start = months === Infinity ? -Infinity : end - months * 30.44 * 864e5;
    return market.series.filter((p) => p.t >= start);
  }, [market, range]);

  const last = market.series[market.series.length - 1].v;
  const open = view[0].v;
  const shown = scrub?.point.v ?? last;
  const change = shown - open;

  const go = useCallback((id: TabId) => {
    setTab(id);
    setPalette(false);
    history.replaceState(null, "", `#${id}`);
    const el = tabsRef.current;
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 64;
      if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.slice(1) as TabId;
      if (TABS.some((t) => t.id === h)) setTab(h);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((p) => !p);
        return;
      }
      const el = e.target as HTMLElement;
      const typing = el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable;
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "/") {
        e.preventDefault();
        setPalette(true);
      } else if (/^[1-7]$/.test(e.key)) {
        go(TABS[Number(e.key) - 1].id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  return (
    <div className="site">
      <Backdrop />
      {/* ── Navigation ─────────────────────────────────────────── */}
      <header className="nav">
        <div className="container nav-inner">
          <button className="logo" onClick={() => go("overview")} aria-label={`${profile.fullName} — home`}>
            <LogoMark size={30} />
            <span className="logo-word">{profile.name}</span>
          </button>

          <button className="search" onClick={() => setPalette(true)}>
            <Icon name="search" size={15} />
            <span>Search sections</span>
            <kbd>⌘K</kbd>
          </button>

          <div className="nav-right">
            <ThemeToggle />
            <button className="btn btn-primary btn-sm" onClick={() => go("contact")}>
              Contact
            </button>
          </div>
        </div>
      </header>

      {/* ── Live market strip (Yahoo Finance) ─────────────────── */}
      <MarketStrip />

      <div className="container layout">
        <main className="main">
          {/* ── Hero: the stock header ───────────────────────── */}
          <section className="hero">
            <div className="hero-id">
              <div className="avatar">
                {profile.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={profile.photo} alt={profile.fullName} width={64} height={64} />
                ) : (
                  <LogoMark size={64} />
                )}
              </div>
              <div>
                <h1 className="hero-name">{profile.fullName}</h1>
                <div className="hero-meta">
                  <span className="chip-ticker">{profile.ticker}</span>
                  <span>{profile.exchange.charAt(0) + profile.exchange.slice(1).toLowerCase()} equity</span>
                  <span className="sep" aria-hidden>
                    ·
                  </span>
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>
            <p className="hero-headline">{profile.headline}</p>

            <div className="quote" aria-live="polite">
              <div className="quote-price">{shown.toFixed(2)}</div>
              <div className="quote-change">
                <span className={change >= 0 ? "up" : "down"}>
                  {change >= 0 ? "+" : "−"}
                  {Math.abs(change).toFixed(2)} ({Math.abs(pct(open, shown)).toFixed(2)}%)
                </span>
                <span className="quote-when">
                  {scrub ? (scrub.milestone ? fmtMonth(scrub.point.t) : fmtDay(scrub.point.t)) : range === "All" ? "since listing" : `past ${range === "1Y" ? "year" : range === "3Y" ? "3 years" : "6 months"}`}
                </span>
              </div>
            </div>

            <PriceChart
              series={view}
              milestones={market.milestones}
              height={320}
              animateKey={range}
              onScrub={setScrub}
              ariaLabel={`Career index, ${range} range, from ${open.toFixed(0)} to ${last.toFixed(0)}. Use arrow keys to scrub milestones.`}
            />

            <div className="chart-foot">
              <div className="ranges" role="group" aria-label="Time range">
                {RANGES.map((r) => (
                  <button key={r.id} className={r.id === range ? "is-active" : ""} aria-pressed={r.id === range} onClick={() => setRange(r.id)}>
                    {r.id}
                  </button>
                ))}
              </div>
              <KindLegend />
            </div>
          </section>

          {/* ── Tabs ─────────────────────────────────────────── */}
          <div className="tabs" ref={tabsRef} role="tablist" aria-label="Sections">
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={t.id === tab}
                aria-controls="tabpanel"
                className={t.id === tab ? "is-active" : ""}
                onClick={() => go(t.id)}
              >
                {t.name}
              </button>
            ))}
          </div>

          <div className="tabpanel" id="tabpanel" role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab}>
            {tab === "overview" && <Overview />}
            {tab === "experience" && <Experience />}
            {tab === "academics" && <Academics />}
            {tab === "skills" && <Skills />}
            {tab === "projects" && <Projects />}
            {tab === "timeline" && <Timeline market={market} />}
            {tab === "contact" && <Contact />}
          </div>
        </main>

        <div className="aside">
          <OrderCard last={last} onContact={() => go("contact")} />
          <p className="aside-note">
            Press <kbd>/</kbd> or <kbd>⌘K</kbd> to jump anywhere.
          </p>
        </div>
      </div>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div className="footer-brand">{profile.fullName}</div>
            <p className="footer-disclaimer">
              The career index is an illustrative measure of progress, not a security. Past performance is, however, a decent indicator of future
              results. Index quotes from Yahoo Finance; may be delayed.
            </p>
          </div>
          <div className="footer-links">
            <a href={`mailto:${profile.links.email}`}>Email</a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profile.links.resume}>Resume</a>
          </div>
        </div>
        <div className="container footer-base">
          <span>© {year}</span>
          {profile.isSample && <span className="sample">Sample data — edit src/data/profile.ts</span>}
        </div>
      </footer>

      {/* ── Mobile CTA bar ─────────────────────────────────────── */}
      <div className="mobile-cta">
        <div>
          <div className="mobile-cta-title">{profile.ticker}</div>
          <div className="mobile-cta-sub">{profile.status}</div>
        </div>
        <button className="btn btn-primary" onClick={() => go("contact")}>
          Get in touch
        </button>
      </div>

      {palette && <CommandPalette onClose={() => setPalette(false)} onGo={go} />}
    </div>
  );
}
