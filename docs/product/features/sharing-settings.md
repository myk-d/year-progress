# Sharing & Display Settings
Status: specified   Epic: — (repo-tracked)   Updated: 2027-01-01

## Summary
Add one-click sharing (Web Share / copy formatted summary + link, plus client-side 1200×630 PNG card export), a static Open Graph social card (`public/og.png`), and lightweight display settings (decimal precision `0 / 2 / 4 / 6` and `24h / 12h` clock format for the `DAY` scale) persisted in `localStorage`. All controls live in a clean, unobtrusive action strip beneath the main card alongside `Embed widget`, keeping `Header` uncluttered.

## Why
- **For whom:** Users who want to share a crisp progress snapshot on X/Telegram/LinkedIn or tailor the readout's precision and clock format to their taste.
- **Job:** Share the current scale progress in one click (as text, link preview, or PNG image) and tune precision/clock format without leaving the minimal Swiss-grid canvas.
- **Value:** Completes the core Elapsed product loop — accurate personal instrument, embeddable widget, and effortless sharing with polished social previews.
- **Success signals:** Accurate truncation at `0/2/4/6` decimals, clean `24h/12h` Day clock, working `Share` + `Save PNG` downloads matching the active theme/scale, and valid `og:image` / `twitter:image` metadata.

## Users & scenarios
- **Share text & link:** User clicks `Share` below the card → on mobile opens native Web Share sheet; on desktop copies formatted text + current scale URL (`Elapsed · 2027 Year Progress: 0.1742% (2027 · DAY 1 / 365) — https://year-progresss.web.app/`) with `Copied` feedback.
- **Download PNG card:** User clicks `Save PNG` → browser downloads a sharp 1200×630 Swiss-grid PNG (`elapsed-year-2027-01-01.png`) matching the active scale, precision, and Light/Dark theme.
- **Paste link in Telegram / X / Slack:** Social crawler fetches `public/og.png` via `og:image` / `twitter:image` (`summary_large_image`) and displays a crisp Elapsed brand card.
- **Tune display settings:** User opens `Settings` → picks `0`, `2`, `4`, or `6` decimals (readout updates immediately, `0` omits the decimal point) and `24h` or `12h` clock (applies to `DAY` scale), persisted in `localStorage['elapsed-settings']`.

## Requirements
1. **Display settings (`src/lib/settings.ts` & `src/hooks/useSettings.ts`):**
   - `Decimals = 0 | 2 | 4 | 6` (default `4`).
   - `ClockFormat = '24h' | '12h'` (default `'24h'`).
   - Persisted safely in `localStorage['elapsed-settings']` (`try/catch` for restricted environments).
   - `formatPercentage(value, decimals = 4)` truncates to `decimals` places (`0` → `"95"`, `2` → `"95.89"`, `4` → `"95.8904"`, `6` → `"95.890410"`), never showing `100` before the interval ends; backward-compatible default `4`.
   - `getScaleProgress(scale, now, { clockFormat })` formats `DAY` scale `primaryMeta` as `HH:MM` (`24h`) or `h:mm AM/PM` (`12h`).
2. **Share text & Web Share (`src/lib/share.ts`):**
   - `buildShareText(progress, formattedPercentage, url)` returns a clean single-line summary.
   - `Share` action uses `navigator.share` when available (falling back gracefully to clipboard copy with `Copied` feedback).
3. **Client-side PNG snapshot (`src/lib/snapshot.ts`):**
   - Renders a 1200×630 Swiss-grid card onto an offscreen `<canvas>` using the active Light/Dark palette, Elapsed geometric mark, scale label, hero percentage, metadata, progress bar with signal-orange needle, and scale ticks; triggers PNG download (`elapsed-<scale>-<YYYY-MM-DD>.png`).
4. **Static Open Graph card (`public/og.png` + `index.html`):**
   - Generate a crisp 1200×630 `public/og.png` in the Elapsed Swiss-grid visual identity.
   - Add `og:image`, `og:image:width="1200"`, `og:image:height="630"`, `twitter:image`, and switch `twitter:card` to `summary_large_image` in `index.html`.
5. **Action strip & mutually exclusive panels (`src/components/SettingsPanel.tsx`, `src/App.tsx`):**
   - Clean bottom action row below the main card (`Share` · `Save PNG` · `Settings` · `Embed widget`).
   - Opening `Settings` closes `Embed widget` and vice versa so only one panel is open at a time.
   - `ProgressReadout` handles `0` decimals cleanly (renders `95%` without a stray decimal dot).

**Out of scope:**
- Elapsed vs. Remaining inversion toggle.
- Server-side dynamic OG image generation per timestamp.
- Custom color/font pickers.

## UX
- **Action strip:** Below the `max-w-[680px]` card, right-aligned on desktop (`flex flex-wrap items-center justify-end gap-1.5 sm:gap-2`), subtle `var(--muted)` → `var(--ink)` monospace buttons with crisp 14px line icons.
- **Settings panel:** Matches `EmbedPanel` Swiss-grid framing (`rounded-[4px] border p-5`), 2-column grid for `DECIMALS` (`0 | 2 | 4 | 6`) and `DAY CLOCK` (`24H | 12H`).
- **PNG snapshot:** High-contrast 1200×630 card with generous Swiss-grid padding, Elapsed mark top-left, scale top-right, large hero percentage + metadata, progress bar + signal-orange needle + ticks, and subtle `elapsed` footer URL.

## Copy
- **Action buttons:** `Share` (`Copied` 2s), `Save PNG` (`Saved` 2s), `Settings`, `Embed widget`
- **Settings panel labels:** `DECIMALS` (`0`, `2`, `4`, `6`), `DAY CLOCK` (`24H`, `12H`)
- **Share text:** `Elapsed · <label>: <formatted>% (<primaryMeta>) — <url>`

## Technical approach
- **S1 (`src/lib/settings.ts`, `src/lib/share.ts`, `src/lib/progress.ts`, unit tests, size S, auto):**
  - Pure settings parser/storage helpers + `useSettings` hook.
  - Extend `formatPercentage(value, decimals = 4)` and `getScaleProgress(scale, now, options?)` cleanly without breaking existing callers.
  - Add `buildShareText` and `copyText` (shared with `EmbedPanel.tsx` to remove duplication!).
  - Unit tests in `src/lib/settings.test.ts`, `src/lib/share.test.ts`, and `src/lib/progress.test.ts`.
- **S2 (`src/lib/snapshot.ts`, `public/og.png`, `index.html`, size S, auto):**
  - Pure `<canvas>` drawing routine `renderSnapshotCanvas(canvas, progress, formattedPercentage, theme)` + `downloadProgressPng(...)`.
  - Generate crisp 1200×630 `public/og.png` matching the Elapsed Swiss-grid brand and wire `og:image` / `twitter:image` in `index.html`.
- **S3 (`src/components/SettingsPanel.tsx`, `src/components/EmbedPanel.tsx`, `src/components/ProgressReadout.tsx`, `src/App.tsx`, size S, auto):**
  - Unified action row beneath the main card (`Share` · `Save PNG` · `Settings` · `Embed widget`) with mutually exclusive open state (`activePanel: 'none' | 'settings' | 'embed'`).
  - Update `ProgressReadout` to handle `0` decimals (`95%` vs `95.89%`).
- **Risks:** Offscreen `<canvas>` font loading may fall back to system monospace if custom fonts aren't ready — use `'JetBrains Mono', ui-monospace, Menlo, monospace` so the PNG always looks sharp even offline.
- **Order:** `S1` → `S2` → `S3`.

## Stories

### S1 Display settings engine, clock format, share text builder, and unit tests — repo-tracked  size S  depends on: —
AC:
1. `src/lib/settings.ts` exports `Decimals` (`0 | 2 | 4 | 6`), `ClockFormat` (`'24h' | '12h'`), `DisplaySettings`, `DEFAULT_SETTINGS`, `readSettings`, `writeSettings` (`localStorage['elapsed-settings']`, `try/catch` safe).
2. `formatPercentage(value, decimals = 4)` truncates to `0`, `2`, `4`, or `6` decimal places without rounding up to `100`; `getScaleProgress('day', now, { clockFormat: '12h' })` formats `primaryMeta` in 12-hour `AM/PM` format.
3. `src/lib/share.ts` exports `buildShareText` and `copyToClipboard` (reused by `EmbedPanel`).
4. Unit tests cover all settings defaults/fallbacks, `0/2/4/6` decimal truncation, `12h`/`24h` formatting, and share text generation; `npm test && npx tsc --noEmit && npm run build` passes.

Test scenarios (qa):
- T1 [auto] Given `0`, `2`, `4`, `6` decimals and `12h`/`24h` clock settings When running `npm test` Then all truncation, clock formatting, storage fallback, and share-text assertions pass (AC 1–4).

### S2 Client-side PNG snapshot renderer and static Open Graph card (`public/og.png`) — repo-tracked  size S  depends on: S1
AC:
1. `src/lib/snapshot.ts` renders a 1200×630 Swiss-grid PNG card on `<canvas>` matching the active scale, formatted percentage, metadata, ticks, and Light/Dark theme, and downloads `elapsed-<scale>-<YYYY-MM-DD>.png`.
2. `public/og.png` (1200×630) exists with the Elapsed Swiss-grid brand design.
3. `index.html` includes `og:image`, `og:image:width="1200"`, `og:image:height="630"`, `twitter:image`, and `twitter:card="summary_large_image"`.
4. `npm test && npx tsc --noEmit && npm run build` passes.

Test scenarios (qa):
- T1 [auto] Given `public/og.png` and `index.html` When inspecting metadata and running build Then `og.png` is copied to `build/og.png` and all OG/Twitter image tags are present (AC 2–4).
- T2 [browser] Given `/` is open When clicking `Save PNG` Then a 1200×630 PNG downloads with no console errors (AC 1).

### S3 Unified action strip (`Share`, `Save PNG`, `Settings`, `Embed widget`) and `SettingsPanel` UI — repo-tracked  size S  depends on: S2
AC:
1. Main page renders a clean bottom action row (`Share`, `Save PNG`, `Settings`, `Embed widget`) below the card; `Settings` and `Embed widget` panels are mutually exclusive.
2. `SettingsPanel` controls `DECIMALS` (`0 / 2 / 4 / 6`) and `DAY CLOCK` (`24H / 12H`), updating the readout immediately and persisting across reloads.
3. `ProgressReadout` renders `0` decimals cleanly without a trailing dot (e.g. `95%`).
4. `Share` uses Web Share API when supported or copies formatted text + URL with `Copied` feedback; `Save PNG` triggers download with `Saved` feedback.
5. Zero horizontal overflow at `1440×900`, `768×1024`, and `375×812` in Light and Dark themes; `npm test && npx tsc --noEmit && npm run build` passes.

Test scenarios (qa):
- T1 [browser] Given `/` is open When toggling decimals (`0/2/4/6`), switching `DAY` clock (`24h/12h`), clicking `Share`, and reloading Then readout updates live, settings persist, and no overflow occurs on mobile/desktop (AC 1–5).

## Decisions & open questions
- **Decision (2027-01-01):** Include Share (Web Share / copy), client-side PNG export, static `public/og.png`, Decimals (`0/2/4/6`), and Day clock format (`24h/12h`), placed in a clean action strip below the main card.
- **Open questions:** None.

## History
- 2027-01-01 — Initial spec drafted via `/feature-new`.
- 2027-01-01 — Status set to `specified` and added to `features/index.md` (tracked in repo, Focus disabled).
