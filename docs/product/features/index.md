# Feature Map

Updated: 2027-01-01

| Feature | Status | Where in code | Spec | Epic | Notes |
|---|---|---|---|---|---|
| Current Year Summary & Date | shipped | `src/App.tsx`, `src/lib/progress.ts` | — | — | Logo, `<year> Year Progress`, `DD MMM YYYY`, `dayOfYear/daysInYear` |
| Year Progress Percentage | shipped | `src/lib/progress.ts`, `src/hooks/useNow.ts` | `docs/product/features/rebranding-redesign.md` | — | Continuous by time, four decimals, updates every second |
| Visual Progress Bar | shipped | `src/App.tsx` | — | — | Two-segment horizontal bar (`w-80`, `h-10`, `#001247` / `#adebff`) |
| Leap Year Detection | shipped | `src/lib/progress.ts` | — | — | Native `Date` (365 vs 366 days) |
| Remove Footer Links | shipped | `src/App.tsx`, `README.md` | `docs/product/features/remove-footer-links.md` | — | Removed Quirk Symbols & GitHub UI/README links and `beaver.svg`; kept `github.svg` for rebranding |
| Static Hosting & CI | shipped | `firebase.json`, `.github/workflows/` | — | — | Firebase Hosting deploy on `main` merge and PR previews |
| Elapsed — Rebranding & Redesign | in progress | `src/`, `index.html`, `vite.config.ts` | `docs/product/features/rebranding-redesign.md` | — | Vite + TS 5 + Vitest (S1), live progress engine (S2), Elapsed Swiss-grid UI & Light/Dark theme (S3) |
| Additional Time Scales | idea | — | — | — | Month, week, day progress and custom events/deadlines |
| Embeddable Widget | idea | — | — | — | Lightweight embeddable progress widget for external sites |
| Sharing & Display Settings | idea | — | — | — | Shareable snapshots/links, themes (dark mode), preferences |
