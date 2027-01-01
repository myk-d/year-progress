# Feature Map

Updated: 2027-01-01

| Feature | Status | Where in code | Spec | Epic | Notes |
|---|---|---|---|---|---|
| Current Year Summary & Date | shipped | `src/App.tsx`, `src/lib/progress.ts` | — | — | Logo, `<year> Year Progress`, `DD MMM YYYY`, `dayOfYear/daysInYear` |
| Year Progress Percentage | shipped | `src/lib/progress.ts`, `src/hooks/useNow.ts` | `docs/product/features/rebranding-redesign.md` | — | Continuous by time, four decimals, updates every second |
| Visual Progress Bar | shipped | `src/components/ProgressReadout.tsx` | `docs/product/features/rebranding-redesign.md` | — | Swiss-grid precision bar with signal-orange needle, `Q1–Q4/100%` ticks, `role="progressbar"` |
| Leap Year Detection | shipped | `src/lib/progress.ts` | — | — | Native `Date` (365 vs 366 days) |
| Remove Footer Links | shipped | `src/App.tsx`, `README.md` | `docs/product/features/remove-footer-links.md` | — | Removed Quirk Symbols & GitHub UI/README links and `beaver.svg`; kept `github.svg` for rebranding |
| Static Hosting & CI | shipped | `firebase.json`, `.github/workflows/` | — | — | Firebase Hosting deploy on `main` merge and PR previews |
| Elapsed — Rebranding & Redesign | shipped | `src/`, `index.html`, `public/logo.svg`, `vite.config.ts` | `docs/product/features/rebranding-redesign.md` | — | Vite + TS 5 + Vitest (S1), live progress engine (S2), Elapsed Swiss-grid UI & Light/Dark theme (S3) |
| Additional Time Scales | shipped | `src/lib/progress.ts`, `src/lib/scale.ts`, `src/components/Header.tsx` | `docs/product/features/time-scales.md` | — | Year / Month / Week (ISO) / Day switcher + `?scale=` URL sync (PR #5) |
| Embeddable Widget | specified | `src/lib/embed.ts`, `src/components/EmbedView.tsx`, `src/components/EmbedPanel.tsx`, `firebase.json` | `docs/product/features/embed-widget.md` | — | `/embed` (`card`/`compact`, theme, transparent bg) + in-app iframe builder (S1–S3) |
| Sharing & Display Settings | idea | — | — | — | Shareable snapshots/links, themes (dark mode), preferences |
