import { cacheLife } from "next/cache";

/**
 * Global indices shown in the market strip. Symbols are Yahoo Finance tickers —
 * the same ones you'd pass to yfinance (e.g. yf.Ticker("^NSEI")).
 * Reorder, add or remove freely.
 */
export const INDICES = [
  { symbol: "^NSEI", name: "Nifty 50", region: "IN" },
  { symbol: "^BSESN", name: "Sensex", region: "IN" },
  { symbol: "^GSPC", name: "S&P 500", region: "US" },
  { symbol: "^DJI", name: "Dow Jones", region: "US" },
  { symbol: "^FTSE", name: "FTSE 100", region: "UK" },
  { symbol: "^GDAXI", name: "DAX", region: "DE" },
  { symbol: "^N225", name: "Nikkei 225", region: "JP" },
  { symbol: "^HSI", name: "Hang Seng", region: "HK" },
  { symbol: "^KS11", name: "KOSPI", region: "KR" },
] as const;

export interface IndexQuote {
  symbol: string;
  name: string;
  region: string;
  price: number;
  change: number;
  changePct: number;
  currency: string;
  /** epoch seconds of the last trade */
  time: number;
  /** epoch seconds — today's regular session window, used to show open/closed */
  sessionStart: number;
  sessionEnd: number;
}

export interface MarketsPayload {
  quotes: IndexQuote[];
  fetchedAt: number;
  source: "Yahoo Finance";
}

interface ChartMeta {
  regularMarketPrice?: number;
  regularMarketChangePercent?: number;
  chartPreviousClose?: number;
  currency?: string;
  regularMarketTime?: number;
  currentTradingPeriod?: { regular?: { start: number; end: number } };
}

async function fetchQuote(index: (typeof INDICES)[number]): Promise<IndexQuote | null> {
  // Yahoo Finance chart API — the same endpoint the yfinance library reads from.
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(index.symbol)}?interval=1d&range=5d`;
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0", Accept: "application/json" },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) return null;
  const json = await res.json();
  const meta: ChartMeta | undefined = json?.chart?.result?.[0]?.meta;
  const price = meta?.regularMarketPrice;
  if (typeof price !== "number") return null;

  // Prefer Yahoo's own day change; fall back to the last completed close.
  let changePct = meta?.regularMarketChangePercent;
  if (typeof changePct !== "number") {
    const closes: (number | null)[] = json?.chart?.result?.[0]?.indicators?.quote?.[0]?.close ?? [];
    const done = closes.filter((c): c is number => typeof c === "number");
    const prev = done.length >= 2 ? done[done.length - 2] : meta?.chartPreviousClose;
    changePct = prev ? ((price - prev) / prev) * 100 : 0;
  }
  const prevClose = price / (1 + changePct / 100);

  return {
    symbol: index.symbol,
    name: index.name,
    region: index.region,
    price,
    change: price - prevClose,
    changePct,
    currency: meta?.currency ?? "",
    time: meta?.regularMarketTime ?? 0,
    sessionStart: meta?.currentTradingPeriod?.regular?.start ?? 0,
    sessionEnd: meta?.currentTradingPeriod?.regular?.end ?? 0,
  };
}

/** All indices, cached for a minute so visitors share one upstream request. */
export async function getIndexQuotes(): Promise<MarketsPayload> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 60, expire: 600 });

  const results = await Promise.allSettled(INDICES.map(fetchQuote));
  const quotes = results.flatMap((r) => (r.status === "fulfilled" && r.value ? [r.value] : []));
  return { quotes, fetchedAt: Date.now(), source: "Yahoo Finance" };
}
