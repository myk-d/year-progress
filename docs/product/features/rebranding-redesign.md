# Elapsed — Rebranding & Swiss-Grid Redesign

Status: shipped Epic: — (repo-tracked) Updated: 2027-01-01

## Summary

Rebrand the app from "Year Progress" to **Elapsed** with a technical, Swiss-grid precision-instrument visual identity, Light/Dark theme support, live second-by-second year progress (fixing the `* 100` percentage bug), and a clean GitHub link in the header. Upgrade the build toolchain from Create React App (`react-scripts`) to Vite + modern TypeScript + Vitest first so the redesigned app is fast, maintainable, and unit-tested, with layout primitives ready for future time scales and embeddable widgets.

## Why

- **For whom:** The creator and web visitors who want a fast, calm, precision glance at how much time has elapsed (see `docs/product/product.md`).
- **Job:** Make checking the passage of time feel like reading a finely crafted measuring instrument — accurate, distraction-free, and shareable.
- **Value:** Turns a dated CRA prototype (with a percentage display bug and static render) into a polished, ownable brand (**Elapsed**) that scales naturally to month/week/day views and embeddable widgets.
- **Success signals:** Accurate live-ticking percentage (`0.0000%–100.0000%`), zero flash-of-wrong-theme on load, clean Lighthouse/build output, and reusable scale-card primitives ready for the next features.

## Users & scenarios

- **Quick check-in (desktop/mobile):** User opens `/` → sees live ticking year percentage, day count, days left, and precision ruler bar in their OS theme (light or dark), with zero chrome or login.
- **Theme switch:** User clicks the Light/Dark toggle in the top bar → palette switches immediately and persists across reloads in `localStorage`.
- **Inspect source:** User clicks the subtle GitHub icon in the top instrument bar → opens `https://github.com/myk-d/year-progress` in a new tab.
- **Share link:** Sharing the URL displays clean **Elapsed** title, description, favicon, and Open Graph metadata.

## Requirements

1. **Toolchain modernization (S1):** Replace `react-scripts` with Vite, `@vitejs/plugin-react`, TypeScript 5.x, and Vitest; preserve Tailwind CSS v3 and keep production output in `build/` so `firebase.json` and GitHub Actions deploy workflows work unchanged.
2. **Accurate live calculation (S2):** Calculate continuous year progress `((now - startOfYear) / (startOfNextYear - startOfYear)) * 100` (fixing the missing `* 100` bug), plus 1-based `dayOfYear`, `totalDays` (365/366 leap-year aware), `daysLeft`, and formatted local date; update live every 1 second without page reload.
3. **Brand identity (S3):** Adopt the name **Elapsed** ("Time passed, clearly"), geometric split-bar SVG mark (`public/logo.svg` + inline component), updated `<title>`, favicon, `theme-color`, and Open Graph / Twitter meta tags.
4. **Swiss-grid visual design (S3):**
    - Light palette: `#F6F5F0` bg, `#FFFFFF` surface, `#121316` ink, `#6B6D74` muted, `#DCDAD2` hairline border, `#E7E5DD` track, `#E04A1D` accent.
    - Dark palette: `#0E0F12` bg, `#15171C` surface, `#F2F1EC` ink, `#8A8D96` muted, `#262932` hairline border, `#1F222A` track, `#FF5A26` accent.
    - Tabular monospace numerals (`tabular-nums`), hairline dividers, precision horizontal bar with signal-orange index needle and `Q1 / Q2 / Q3 / Q4 / 100%` ruler ticks.
5. **Theme toggle (S3):** Default to `prefers-color-scheme`; allow manual Light/Dark toggle stored in `localStorage` (`elapsed-theme`); prevent flash of wrong theme via inline pre-paint script in `index.html`.
6. **Header & GitHub link (S3):** Minimal top instrument bar with **Elapsed** mark + wordmark, active `YEAR` scale indicator (layout slot ready for future scales), theme toggle button, and GitHub link (`https://github.com/myk-d/year-progress`) styled to match `currentColor`.
7. **Widget/scale-ready architecture (S3):** Extract the progress display into a clean, self-contained component (`ProgressReadout`) decoupled from page chrome so future multi-scale tabs and `/embed` widget routes reuse it directly.

**Out of scope:**

- Interactive Month / Week / Day / Custom deadline scales (separate follow-up feature).
- Embeddable widget route & iframe snippet generator (separate follow-up feature).
- Backend, analytics, user accounts, or multi-language i18n.

## UX

- **Layout:** Full-height centered instrument frame (`min-h-svh`), max-width ~`680px`, generous breathing room, crisp `1px` hairlines.
- **Top bar:** Left: Elapsed SVG mark + `ELAPSED` wordmark (tracking-widest uppercase). Right: active `YEAR` label, theme toggle (`aria-label` + keyboard focus ring), and GitHub icon link (`target="_blank" rel="noreferrer"`).
- **Main readout:**
    - Hero metric: large monospace integer (`95`) + muted fractional precision (`.8904%`), `font-variant-numeric: tabular-nums` so digits never jitter as seconds tick.
    - Right-aligned metadata stack: `<YEAR> · DAY <n> / <total>` and `<DD MMM YYYY> · <left>D LEFT`.
    - Precision bar: `h-3` sharp-cornered (`2px` radius) track, solid ink fill, `2px` accent index needle at the leading edge, and `Q1 / Q2 / Q3 / Q4 / 100%` ticks below.
- **Responsive:** Stacks metadata neatly below hero metric on `< 480px` (`390×844` mobile) with zero horizontal overflow; stays balanced on `1024×768` and `1440×900`.
- **Accessibility:** Semantic `<header>` and `<main>`, `role="progressbar"` with `aria-valuenow` / `aria-valuemin="0"` / `aria-valuemax="100"`, visible focus rings, WCAG AA contrast in both themes.

## Copy

- **Brand name:** `Elapsed`
- **Page title:** `Elapsed — Year Progress`
- **Meta description:** `Time passed, clearly. Live year progress in a minimalist precision scale.`
- **Scale badge:** `YEAR`
- **Readout metadata:** `<YYYY> · DAY <N> / <TOTAL>` and `<DD MMM YYYY> · <N>D LEFT`
- **Ticks:** `Q1`, `Q2`, `Q3`, `Q4`, `100%`
- **Controls (`aria-label`):** `Switch to dark theme` / `Switch to light theme`, `View source on GitHub`

## Technical approach

- **S1 (Vite migration, size M, manual):** Replace `react-scripts` with `vite`, `@vitejs/plugin-react`, `vitest`, `typescript` 5.x, `tailwindcss` 3.x + `postcss` + `autoprefixer`. Move `public/index.html` → `index.html` (updating `%PUBLIC_URL%` paths to `/`), configure `vite.config.ts` with `build: { outDir: 'build' }` so `firebase.json` and CI workflows stay intact. Drop unused `firebase` runtime SDK from `package.json` if not imported anywhere (confirmed: zero imports in `src/`).
- **S2 (Calculation engine, size S, auto):** Pure functions in `src/lib/progress.ts` using native `Date` (no Day.js needed, or keep minimal — native `Date` avoids extra bundle weight and handles leap years cleanly via `new Date(year + 1, 0, 1) - new Date(year, 0, 1)`). `src/hooks/useNow.ts` with `setInterval(1000)` cleanup. Unit tests in `src/lib/progress.test.ts` via Vitest.
- **S3 (Elapsed UI + Theme + Meta, size M, auto):** CSS custom properties in `src/index.css` driven by `.dark` class on `<html>`; inline theme-init script in `index.html`; `src/hooks/useTheme.ts`; `src/components/ElapsedMark.tsx`, `src/components/Header.tsx`, `src/components/ProgressReadout.tsx`. Replace `public/logo.svg` with new Elapsed mark; update `src/assets/github.svg` or render inline SVG with `currentColor` (remove unused `src/assets/logo.svg` if superseded).
- **Risks:** CI workflows (`.github/workflows/firebase-hosting-*.yml`) run `npm ci && npm run build` — keeping `build/` as Vite's `outDir` and keeping `npm run build` working ensures zero CI breakage. Mark S1 manual (not `/factory-run`) because it upgrades major build dependencies.
- **Order:** `S1` → `S2` → `S3`.

## Stories

### S1 Migrate build toolchain from CRA to Vite, TypeScript 5, and Vitest — repo-tracked size M depends on: —

AC:

1. `react-scripts` is removed; Vite (`vite`, `@vitejs/plugin-react`), TypeScript 5.x, Tailwind CSS v3 + PostCSS, and Vitest are installed and configured.
2. `index.html` sits at repo root with valid Vite module entry (`src/index.tsx`); `vite.config.ts` outputs production builds to `build/`.
3. `package.json` provides `dev`, `build`, `preview`, `test` (`vitest run`), and `typecheck` (`tsc --noEmit`).
4. Existing app renders identically after migration; `npx tsc --noEmit && npm run build` passes cleanly with zero errors.
5. Unused `firebase` runtime dependency (not imported in `src/`) is removed from `package.json` and `package-lock.json`.

Test scenarios (qa):

- T1 [auto] Given the migrated repo When running `npx tsc --noEmit && npm run build` Then both succeed and output bundle files into `build/` (AC 1, AC 2, AC 3, AC 4).
- T2 [browser] Given `npm run dev` is serving `/` When loading the page Then the existing app renders with zero console or network errors (AC 4).

### S2 Live year-progress calculation engine with unit tests — repo-tracked size S depends on: S1

AC:

1. `src/lib/progress.ts` exports a pure `getYearProgress(now: Date)` returning `year`, `percentage` (`0–100`, continuous to the millisecond, fixing the `* 100` bug), `dayOfYear` (`1–365` or `1–366`), `totalDays` (`365` or `366`), `daysLeft`, and `dateLabel` (`DD MMM YYYY`).
2. `src/hooks/useNow.ts` updates the timestamp every 1000ms and clears the timer on unmount.
3. `src/lib/progress.test.ts` covers common year (365 days), leap year (366 days), Jan 1 `00:00:00` (`0%`, day 1), mid-year, and Dec 31 `23:59:59` (~`100%`, last day, `0` days left).
4. `npm test` and `npx tsc --noEmit && npm run build` pass cleanly.

Test scenarios (qa):

- T1 [auto] Given `src/lib/progress.test.ts` When running `npm test` Then all common-year, leap-year, boundary, and percentage-range assertions pass (AC 1, AC 3, AC 4).
- T2 [auto] Given `useNow` is mounted and unmounted When checking timers Then interval fires every 1000ms and is cleared on unmount (AC 2).

### S3 Elapsed brand identity, Swiss-grid UI redesign, and Light/Dark theme — repo-tracked size M depends on: S2

AC:

1. Brand updated to **Elapsed**: new geometric split-bar SVG logo (`public/logo.svg`), `<title>Elapsed — Year Progress</title>`, `theme-color`, and Open Graph / Twitter meta tags in `index.html`.
2. Swiss-grid UI rendered in `src/App.tsx` using reusable `ProgressReadout` and `Header` components: tabular monospace hero percentage (live ticking every second), year / day-of-year / days-left metadata, sharp horizontal bar with signal-orange needle, and `Q1 / Q2 / Q3 / Q4 / 100%` ticks.
3. Light and Dark themes match the specified palettes, default to `prefers-color-scheme`, toggle via header button, persist in `localStorage` (`elapsed-theme`), and apply before first paint with no theme flash.
4. Header includes the `YEAR` scale label and a clean GitHub icon link to `https://github.com/myk-d/year-progress` (`target="_blank" rel="noreferrer"`).
5. Accessible markup (`<header>`, `<main>`, `role="progressbar"` with ARIA value attributes, focus rings) and responsive layout with zero horizontal overflow at `1440×900`, `1024×768`, and `390×844`.
6. `npm test && npx tsc --noEmit && npm run build` passes cleanly.

Test scenarios (qa):

- T1 [browser] Given `/` is loaded at `1440×900`, `1024×768`, and `390×844` When observing for 2 seconds Then the percentage ticks live in `0–100%` range with no layout shift or horizontal overflow (AC 2, AC 5).
- T2 [browser] Given the theme toggle is clicked When reloading the page Then the chosen Light/Dark theme persists with no flash of the opposite theme (AC 3).
- T3 [browser] Given the header GitHub link When inspecting attributes Then it points to `https://github.com/myk-d/year-progress` with `target="_blank" rel="noreferrer"` (AC 4).
- T4 [browser] Given `<head>` metadata When inspecting DOM Then title is `Elapsed — Year Progress`, favicon loads `/logo.svg` (HTTP 200), and OG tags are present (AC 1).
- T5 [auto] Given the final branch When running `npm test && npx tsc --noEmit && npm run build` Then all checks pass (AC 6).

## Decisions & open questions

- **Decision (2026-12-16):** Brand name chosen: **Elapsed** (from visual comparison of Vernier, Elapsed, Span, Meridian, Epoch).
- **Decision (2026-12-16):** Visual direction: Technical / Swiss-grid minimalism with Light (`#F6F5F0` / `#121316` / `#E04A1D`) and Dark (`#0E0F12` / `#F2F1EC` / `#FF5A26`) palettes.
- **Decision (2026-12-16):** Upgrade CRA → Vite + TypeScript 5 + Vitest as separate Story `S1` before the redesign (`S2`, `S3`).
- **Open questions:** None.

## History

- 2026-12-16 — Initial spec drafted via `/feature-new` after visual brand selection (`Elapsed`).
- 2026-12-16 — Status set to `specified` and added to `features/index.md` (tracked in repo, Focus disabled).
- 2027-01-01 — S2 implemented: `src/lib/progress.ts`, `src/hooks/useNow.ts`, unit tests; current page wired to them (percentage bug fixed, date shown as `DD MMM YYYY`), Day.js removed.
- 2027-01-01 — S3 merged (PR #4): Elapsed brand identity, Swiss-grid UI (`Header`, `ElapsedMark`, `ProgressReadout`), Light/Dark theme (`useTheme` + pre-paint script), OG/Twitter meta tags, `useTheme.test.ts`; status set to `shipped`.
