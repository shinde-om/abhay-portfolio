"use client";

import { useEffect, useState } from "react";
import type { IndexQuote, MarketsPayload } from "@/lib/markets";
import { useNow } from "@/lib/now";
import { Delta } from "./ui";

const PLACEHOLDER = ["Nifty 50", "Sensex", "S&P 500", "Dow Jones", "FTSE 100", "DAX", "Nikkei 225", "Hang Seng", "KOSPI"];
const REFRESH_MS = 60_000;

const fmt = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function MarketStrip() {
  const [data, setData] = useState<MarketsPayload | null>(null);
  const [failed, setFailed] = useState(false);
  const now = useNow(30_000);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch("/api/markets", { cache: "no-store" });
        const json: MarketsPayload = await res.json();
        if (!alive) return;
        if (json.quotes?.length) {
          setData(json);
          setFailed(false);
        } else setFailed(true);
      } catch {
        if (alive) setFailed(true);
      }
    };
    load();
    const id = setInterval(() => {
      if (document.visibilityState === "visible") load();
    }, REFRESH_MS);
    const onVisible = () => document.visibilityState === "visible" && load();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      alive = false;
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  const isOpen = (q: IndexQuote) => now != null && q.sessionStart > 0 && now / 1000 >= q.sessionStart && now / 1000 <= q.sessionEnd;

  const items = data?.quotes.length
    ? data.quotes.map((q) => (
        <span
          className="strip-item"
          key={q.symbol}
          title={`${q.name} (${q.symbol}) · ${isOpen(q) ? "Market open" : "Market closed"} · ${q.currency}`}
        >
          <span className={`mkt-dot${isOpen(q) ? " is-open" : ""}`} aria-label={isOpen(q) ? "open" : "closed"} />
          <span className="strip-sym">{q.name}</span>
          <span className="strip-val">{fmt(q.price)}</span>
          <span className={`strip-chg ${q.change >= 0 ? "up" : "down"}`}>
            {q.change >= 0 ? "+" : "−"}
            {fmt(Math.abs(q.change))}
          </span>
          <Delta value={q.changePct} />
        </span>
      ))
    : PLACEHOLDER.map((name) => (
        <span className="strip-item is-loading" key={name}>
          <span className="mkt-dot" />
          <span className="strip-sym">{name}</span>
          <span className="strip-skel" />
        </span>
      ));

  const updated =
    data && now != null
      ? new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false }).format(data.fetchedAt)
      : null;

  return (
    <div className="strip" aria-label="Global market indices">
      <div className="strip-label">
        <span className={`live-dot${failed ? " is-off" : ""}`} aria-hidden />
        <span>Markets</span>
        {updated && <span className="strip-updated">{updated}</span>}
        {failed && !data && <span className="strip-updated">Unavailable</span>}
      </div>
      <div className="strip-viewport">
        <div className="strip-track">
          {[0, 1].map((dup) => (
            <div className="strip-set" key={dup} aria-hidden={dup === 1}>
              {items}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
