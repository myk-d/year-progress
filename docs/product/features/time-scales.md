# Additional Time Scales (Year, Month, Week, Day)
Status: shipped   Epic: — (repo-tracked)   Updated: 2027-01-01

## Summary
Expand **Elapsed** from a single year-progress view to four built-in time scales — **Year**, **Month**, **Week** (ISO 8601, Mon→Sun), and **Day** — switched directly from the top instrument header and synced with the `?scale=` URL query parameter. Reuses the existing `ProgressReadout` component and lays the exact `?scale=` contract needed by the upcoming embeddable widget.

## Why
- **For whom:** Existing Elapsed users who check year progress occasionally and also want a quick, calm pulse on the current month, work week, or day.
- **Job:** Measure how much of the current year, month, week, or day has elapsed in one click, without adding forms, accounts, or clutter.
- **Value:** Turns Elapsed from a once-a-month curiosity into a daily utility while preserving the single-focus Swiss-grid instrument feel.
- **Success signals:** Instant switching across all 4 scales with live 1-second ticking, accurate leap-year / month-length / ISO-week math, and shareable `?scale=` URLs.

## Users & scenarios
- **Default open (`/`):** User opens `/` → sees **Year** progress as before (clean default, zero visual clutter).
- **Quick scale switch:** User clicks `MONTH`, `WEEK`, or `DAY` in the header → the hero percentage, metadata, progress bar, ruler ticks, and `<title>` update immediately; URL updates to `?scale=month` (or `/` for `year`).
- **Direct link / bookmark:** User opens `/?scale=day` or `/?scale=week` → loads directly into that scale; invalid `?scale=foo` falls back cleanly to `year`.

## Requirements
1. **Four built-in scales:** `year`, `month`, `week` (ISO 8601 Monday→Sunday), and `day` (local `00:00:00`→`24:00:00`), all continuous to the millisecond (`0–100%`, truncated to 4 decimals via `formatPercentage`).
2. **Accurate scale math & metadata:**
   - **Year:** `YEAR` · ticks `Q1 / Q2 / Q3 / Q4 / 100%` · primary `<YYYY> · DAY <n> / <365|366>` · secondary `<DD MMM YYYY> · <left>D LEFT`.
   - **Month:** `MONTH` · ticks `W1 / W2 / W3 / W4 / 100%` · primary `<MMM YYYY> · DAY <n> / <28|29|30|31>` · secondary `<DD MMM YYYY> · <left>D LEFT`.
   - **Week (ISO Mon→Sun):** `WEEK` · ticks `MON / TUE / WED / THU / FRI / SAT / SUN` · primary `WEEK <WW> · DAY <1-7> / 7` · secondary `<DD MMM YYYY> · <left>D LEFT`.
   - **Day:** `DAY` · ticks `00 / 06 / 12 / 18 / 24` · primary `<DD MMM YYYY> · <HH:MM>` · secondary `<HH>H <MM>M LEFT` (full hours and minutes remaining until midnight).
3. **URL synchronization:** `?scale=month|week|day` sets the initial active scale; missing or invalid values fall back to `year`. Switching scales updates the URL via `history.replaceState` (`year` removes the `scale` param to keep `/` clean).
4. **Header scale switcher:** Accessible 4-button switcher (`YEAR`, `MONTH`, `WEEK`, `DAY`) in `Header.tsx` with clear active indicator (ink text + `2px` signal-orange accent underline) and keyboard focus rings.
5. **Dynamic page title:** Update `document.title` to `Elapsed — <Year|Month|Week|Day> Progress`.
6. **Responsive layout:** On desktop/tablet (`≥ 640px`), scale tabs sit inline in the header; on narrow mobile (`< 640px`, e.g. `375×812`), scale tabs move to a clean hairline-separated strip beneath the brand/controls row so nothing crowds or overflows horizontally.

**Out of scope:**
- Custom user-defined events or deadlines (separate future feature).
- Persisting last-used scale in `localStorage` (URL `?scale=` is the single source of truth; default is always `year`).
- Multi-scale overview screen showing all 4 bars simultaneously.
- Embeddable widget route `/embed` (next feature in roadmap).

## UX
- **Desktop (`≥ 640px`):** Single header row: Left = Elapsed mark + `ELAPSED`; Right = `[YEAR | MONTH | WEEK | DAY]` switcher, vertical hairline divider, theme toggle, GitHub link.
- **Mobile (`< 640px`):** Top row = Elapsed mark + `ELAPSED` on left, theme toggle + GitHub link on right; second compact hairline-bordered row = full-width evenly spaced `YEAR / MONTH / WEEK / DAY` tabs with comfortable tap height (`min-h-[40px]`).
- **Active state:** Active tab uses `var(--ink)` text + `2px` bottom bar in `var(--accent)`; inactive tabs use `var(--muted)` with `hover:text-[var(--ink)]`.
- **Accessibility:** Switcher uses `role="tablist"` with `role="tab"` and `aria-selected`, keyboard-focusable with `focus-visible:ring-2`.

## Copy
- **Tab labels:** `YEAR`, `MONTH`, `WEEK`, `DAY`
- **Page titles:** `Elapsed — Year Progress`, `Elapsed — Month Progress`, `Elapsed — Week Progress`, `Elapsed — Day Progress`
- **ARIA label for switcher:** `Time scale`
- **Readout labels:** `<YYYY> Year Progress`, `<MMM YYYY> Month Progress`, `Week <WW> Progress`, `Day Progress`

## Technical approach
- **S1 (Calculation engine + URL helper, size S, auto):**
  - Extend `src/lib/progress.ts` with `TimeScale`, `ScaleProgress`, `getScaleProgress(scale, now)` (delegating to `getYearProgress`, `getMonthProgress`, `getWeekProgress`, `getDayProgress`, using native `Date` + UTC calendar math for DST safety, and ISO 8601 week numbering for `WEEK`).
  - Add `src/lib/scale.ts` with `TIME_SCALES`, `isTimeScale`, `parseScale(search)`, and `getScaleSearch(scale, currentSearch)` (preserves unrelated query params if any, omits `scale` for `'year'`).
  - Comprehensive unit tests in `src/lib/progress.test.ts` and `src/lib/scale.test.ts`.
- **S2 (Header switcher + URL sync + App wiring, size S, auto):**
  - Add `src/hooks/useScale.ts` managing active `TimeScale` from `window.location.search`, syncing via `window.history.replaceState` + `popstate`, and updating `document.title`.
  - Update `src/components/Header.tsx` with responsive scale tablist (`YEAR`, `MONTH`, `WEEK`, `DAY`).
  - Update `src/App.tsx` to render `getScaleProgress(scale, now)` through `ProgressReadout` (no changes needed to `ProgressReadout`'s core layout!).
- **Risks:** ISO week numbering around Jan 1 / Dec 31 (e.g. Jan 1 2027 is Friday → ISO Week 53 of 2026) and DST transitions for `DAY` progress (23h / 25h local days) — mitigate by computing `start` and `end` via local `new Date(y, m, d)` and `new Date(y, m, d + 1)` and covering both cases in Vitest.
- **Order:** `S1` → `S2`.

## Stories

### S1 Multi-scale time progress engine and URL scale helper with unit tests — repo-tracked  size S  depends on: —
AC:
1. `src/lib/progress.ts` exports `TimeScale` (`'year' | 'month' | 'week' | 'day'`), `ScaleProgress`, and `getScaleProgress(scale, now)` supporting all 4 scales with continuous `0–100%` progress, accurate calendar metadata, and scale-specific ticks (`Q1–Q4/100%`, `W1–W4/100%`, `MON–SUN`, `00–24`).
2. `WEEK` starts on Monday (ISO 8601, day `1–7`, ISO week number `01–53`); `MONTH` handles 28, 29 (leap Feb), 30, and 31-day months; `DAY` handles local midnight-to-midnight and remaining `HH`H `MM`M.
3. `src/lib/scale.ts` exports `parseScale(search)` (returns `'year'` for missing/invalid values) and `getScaleUrl(scale, pathname, search)` (omits `scale` for `'year'`, sets `?scale=<scale>` otherwise).
4. Existing `getYearProgress` and `formatPercentage` exports remain backward-compatible.
5. `src/lib/progress.test.ts` and `src/lib/scale.test.ts` cover all 4 scales (including leap Feb, ISO week boundary, midnight/noon/end-of-day) and URL parsing; `npm test && npx tsc --noEmit && npm run build` passes.

Test scenarios (qa):
- T1 [auto] Given dates across common year, leap Feb, ISO week year-boundary (e.g. 2027-01-01 Fri), and day boundaries (`00:00:00`, `12:00:00`, `23:59:59`) When calling `getScaleProgress` Then percentage, metadata, and ticks match exact expectations (AC 1, AC 2, AC 4).
- T2 [auto] Given valid, invalid, and empty query strings When calling `parseScale` and `getScaleUrl` Then defaults and serialization behave per spec (AC 3, AC 5).

### S2 Header scale switcher, URL query sync, and responsive UI — repo-tracked  size S  depends on: S1
AC:
1. `Header.tsx` renders an accessible 4-tab switcher (`YEAR`, `MONTH`, `WEEK`, `DAY`, `role="tablist"` / `role="tab"` / `aria-selected`) with active signal-orange underline indicator and keyboard focus rings.
2. Selecting a scale immediately updates `ProgressReadout` (hero percentage, metadata, bar, ticks), `document.title` (`Elapsed — <Scale> Progress`), and URL query string (`?scale=month|week|day`, or clean `/` for `year`).
3. Opening `/?scale=month`, `/?scale=week`, or `/?scale=day` directly renders that scale; invalid `?scale=foo` renders `year`.
4. Layout stays clean with zero horizontal overflow at `1440×900`, `768×1024`, and `375×812` in both Light and Dark themes (mobile places scale tabs in a clean secondary hairline row).
5. `npm test && npx tsc --noEmit && npm run build` passes cleanly.

Test scenarios (qa):
- T1 [browser] Given `/` is loaded at `1440×900`, `768×1024`, and `375×812` When clicking `MONTH`, `WEEK`, `DAY`, and back to `YEAR` Then readout, ticks, `<title>`, and URL update live with zero horizontal overflow in Light and Dark modes (AC 1, AC 2, AC 4).
- T2 [browser] Given `/?scale=day` and `/?scale=invalid` are opened directly When inspecting active tab and readout Then `DAY` and `YEAR` are active respectively (AC 3).
- T3 [auto] Given the final branch When running `npm test && npx tsc --noEmit && npm run build` Then all checks pass (AC 5).

## Decisions & open questions
- **Decision (2027-01-01):** Include 4 built-in scales (`YEAR`, `MONTH`, `WEEK`, `DAY`); custom deadlines deferred to a separate feature.
- **Decision (2027-01-01):** Single active scale via header switcher + `?scale=` URL sync (default `year`, no `localStorage`).
- **Decision (2027-01-01):** ISO 8601 week (Monday start).
- **Open questions:** None.

## History
- 2027-01-01 — Initial spec drafted via `/feature-new`.
- 2027-01-01 — Status set to `specified` and added to `features/index.md` (tracked in repo, Focus disabled).
- 2027-01-01 — Shipped on `main` (PR #5: Year/Month/Week/Day engine, header switcher, `?scale=` URL sync, 30 tests passing).
