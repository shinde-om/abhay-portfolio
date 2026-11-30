# ABHAY Terminal — finance-themed portfolio

A personal portfolio styled like a market terminal (Bloomberg density, Groww-style gains/losses).
Built with Next.js 16, no UI or chart libraries — all charts are hand-built SVG.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

## Edit your content

**Everything lives in [`src/data/profile.ts`](src/data/profile.ts).** Replace the sample data, then set
`isSample: false` to remove the "SAMPLE DATA" badge.

| Part of the page | Driven by |
|---|---|
| Header price chart | `milestones` — each one sets a "career index" level; `chartVolatility` controls the wiggle |
| "Get in touch" card | `status`, `availability`, `openTo`, `relocation`, `links` |
| Overview (1) | `summary`, `consensus`, `news`, plus fundamentals computed from everything else |
| Experience (2) | `experience` (`end: null` = current role) |
| Academics (3) | `education`, `semesters`, `gradeScale`, `certifications` |
| Skills (4) | `skills` — `history` drives each sparkline and the market strip |
| Projects (5) | `projects` |
| Timeline (6) | computed from `milestones` (annual returns + milestone table) |
| Contact (7) | `links` — drop your resume at `public/resume.pdf` |

## Live market strip

The ticker under the nav shows live global indices (Nifty 50, Sensex, S&P 500, Dow Jones, FTSE 100, DAX,
Nikkei 225, Hang Seng, KOSPI) from Yahoo Finance — the same data source the `yfinance` library uses.

- To change which indices appear, edit `INDICES` in [`src/lib/markets.ts`](src/lib/markets.ts) using Yahoo
  tickers (e.g. `^NSEBANK` for Bank Nifty).
- The server fetches once a minute and shares the result with every visitor; the page refreshes it every
  60 seconds while the tab is open. Green dot = that market is currently in session.
- Yahoo's feed is unofficial and some exchanges are delayed ~15 minutes. If it's ever unreachable the strip
  shows "Unavailable" instead of breaking the page.

## Navigating

- `⌘K` / `Ctrl+K` or `/` opens the command palette (try `work`, `grades`, or terminal codes like `EXP`).
- `1`–`7` jump between tabs; hover or use `←` `→` on the chart to scrub — the header price follows.
- Light/dark toggle in the nav (remembered per visitor).
- Each tab has a shareable link: `/#experience`, `/#academics`, `/#timeline`, …

## Deploy

The site is fully static. Easiest no-code route: run `npm run build`, then drag the project folder onto
[Vercel Drop](https://vercel.com/drop). Or run `npx vercel` from this folder.
