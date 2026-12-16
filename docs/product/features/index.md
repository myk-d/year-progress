# Feature Map

Updated: 2026-12-16

| Feature | Status | Where in code | Spec | Epic | Notes |
|---|---|---|---|---|---|
| Current Year Summary & Date | shipped | `src/App.tsx` | — | — | Logo, `<year> Year Progress`, `DD.MM.YYYY`, `dayOfYear/daysInYear` |
| Year Progress Percentage | partial | `src/App.tsx` | — | — | Bug on line 28: missing `* 100` (renders `0.xxxx%` instead of `xx.xxxx%`); calculated once on mount |
| Visual Progress Bar | shipped | `src/App.tsx` | — | — | Two-segment horizontal bar (`w-80`, `h-10`, `#001247` / `#adebff`) |
| Leap Year Detection | shipped | `src/App.tsx` | — | — | Uses `dayjs/plugin/isLeapYear` (365 vs 366 days) |
| Remove Footer Links | shipped | `src/App.tsx`, `README.md` | `docs/product/features/remove-footer-links.md` | — | Removed Quirk Symbols & GitHub UI/README links and `beaver.svg`; kept `github.svg` for rebranding |
| Static Hosting & CI | shipped | `firebase.json`, `.github/workflows/` | — | — | Firebase Hosting deploy on `main` merge and PR previews |
| Elapsed — Rebranding & Redesign | specified | `src/`, `index.html`, `vite.config.ts` | `docs/product/features/rebranding-redesign.md` | — | Vite + TS 5 + Vitest (S1), live progress engine (S2), Elapsed Swiss-grid UI & Light/Dark theme (S3) |
| Additional Time Scales | idea | — | — | — | Month, week, day progress and custom events/deadlines |
| Embeddable Widget | idea | — | — | — | Lightweight embeddable progress widget for external sites |
| Sharing & Display Settings | idea | — | — | — | Shareable snapshots/links, themes (dark mode), preferences |
