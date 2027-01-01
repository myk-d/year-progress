# Embeddable Widget (`/embed`)
Status: shipped   Epic: — (repo-tracked)   Updated: 2027-01-01

## Summary
Add a standalone `/embed` route that renders **Elapsed** as a lightweight, zero-chrome widget in two variants (`card` and `compact`), configurable via URL query parameters (`scale`, `theme`, `variant`, `bg=transparent`). Add a clean **Embed** panel on the main page so anyone can customize options, preview the widget live, and copy a ready-to-paste `<iframe>` snippet, plus Firebase Hosting SPA rewrite so `/embed` resolves cleanly in production.

## Why
- **For whom:** Users who want Elapsed embedded inside Notion pages, personal sites, READMEs/blogs, or home dashboards.
- **Job:** Drop a live, accurate time-progress instrument onto any webpage with one `<iframe>` snippet and zero setup.
- **Value:** Extends Elapsed beyond a standalone tab into a reusable precision widget that carries the brand everywhere it is embedded.
- **Success signals:** `/embed` renders cleanly in both `card` and `compact` variants with zero scrollbars/overflow and zero theme flash; `Copy <iframe>` produces a working snippet for any combination of options.

## Users & scenarios
- **Generate embed code:** User opens `/`, clicks `Embed` → adjusts scale (`year/month/week/day`), theme (`auto/light/dark`), variant (`card/compact`), and transparent background → sees live preview → clicks `Copy <iframe>`.
- **Render in Notion / blog / dashboard:** Host page embeds `<iframe src="https://year-progresss.web.app/embed?scale=year&theme=dark&variant=compact&bg=transparent" ...>` → renders a live-ticking Swiss-grid widget with zero header chrome, zero scrollbars, and accurate theme/transparency.
- **Fallback safety:** Invalid query params (e.g. `?scale=bad&variant=huge&theme=neon`) fall back cleanly to defaults (`scale=year`, `theme=auto`, `variant=card`, `transparent=false`).

## Requirements
1. **Route & hosting:** Serve `/embed` (and `/embed/`) from the SPA; add `rewrites: [{ "source": "**", "destination": "/index.html" }]` to `firebase.json` so direct `/embed` loads work on Firebase Hosting.
2. **Query parameters:**
   - `scale`: `year | month | week | day` (default `year`, reusing `parseScale`).
   - `theme`: `auto | light | dark` (default `auto` → follows `prefers-color-scheme`; explicit `light`/`dark` overrides without writing to `localStorage`).
   - `variant`: `card | compact` (default `card`).
   - `bg`: `transparent` enables transparent canvas (`html`/`body` background transparent); omitted or anything else uses theme surface/background.
3. **Pre-paint theme & transparency:** Update `index.html` inline script so `/embed?theme=light|dark` and `?bg=transparent` apply before first paint (zero flash in iframes).
4. **Widget variants:**
   - **`card`:** Compact Swiss-grid instrument card with Elapsed mark, uppercase scale label, live tabular percentage (4 decimals), primary/secondary metadata, sharp progress bar with signal-orange needle, and scale ticks. Clicking the brand mark opens Elapsed (`/`) in a new tab.
   - **`compact`:** Single-row precision strip (`~48–56px` tall) with Elapsed mark, scale label, live progress bar + orange needle, and tabular percentage (`XX.XX%`).
5. **Embed builder on main page:** Subtle `Embed` toggle button below the main card (keeping `Header` uncluttered) opening a collapsible Swiss-grid panel with controls for scale, theme, variant, transparent bg, live preview, monospace `<iframe>` snippet, and `Copy` button (`Copied` confirmation).
6. **Zero storage crashes:** `/embed` works cleanly in sandboxed iframes where `localStorage` is blocked.

**Out of scope:**
- Custom colors, fonts, or custom countdown targets (future feature).
- JavaScript `<script>` embed loader (standard `<iframe>` only).
- Server-side SVG/PNG image rendering for GitHub READMEs.

## UX
- **`/embed` (`card`):** Full-width fluid container (`w-full`), crisp `1px` border (unless transparent bg wants subtle border — keep hairline border so it frames nicely on any host background), zero outer page padding or scrollbars.
- **`/embed` (`compact`):** Single horizontal row (`flex items-center gap-3 px-3.5 py-2.5`), `whitespace-nowrap`, fluid progress bar (`flex-1 min-w-[80px]`), tabular percentage on the right.
- **Embed panel on `/`:** Subtle bottom bar below the main card (`Embed widget` button with chevron/code icon). Expanded panel uses the same `max-w-[680px]` width and hairline borders: 2-column compact control grid → live preview box (checkerboard hint when `transparent` is enabled) → monospace snippet + `Copy` button.

## Copy
- **Main page trigger:** `Embed widget`
- **Panel labels:** `SCALE`, `THEME`, `VARIANT`, `BACKGROUND` (`Solid` / `Transparent`), `PREVIEW`, `IFRAME CODE`
- **Copy button:** `Copy snippet` → `Copied` (2s)
- **Iframe `title`:** `Elapsed — <Scale> Progress Widget`

## Technical approach
- **S1 (`src/lib/embed.ts` + `src/lib/embed.test.ts` + `firebase.json`, size S, auto):**
  - Pure config parsing (`isEmbedPath`, `parseEmbedConfig`), URL builder (`buildEmbedUrl`), and `<iframe>` snippet generator (`buildIframeSnippet`, `height="176"` for `card`, `height="52"` for `compact`).
  - Add SPA rewrite to `firebase.json`.
- **S2 (`src/components/EmbedView.tsx` + `src/App.tsx` + `index.html`, size S, auto):**
  - `EmbedView` renders `card` or `compact` using `useNow()` and `getScaleProgress(config.scale, now)`.
  - Dedicated theme effect in `EmbedView` applies `html.dark` from `config.theme` (`auto`/`light`/`dark`) and `data-embed-transparent` class without touching `localStorage`.
  - Pre-paint script in `index.html` honors `?theme=light|dark` and `?bg=transparent` on `/embed`.
- **S3 (`src/components/EmbedPanel.tsx` + `src/App.tsx`, size S, auto):**
  - Collapsible panel synced initially with current active scale, rendering a direct React preview of the widget (no nested iframe overhead!) + live `<iframe>` snippet + clipboard copy with fallback.
- **Risks:** `firebase.json` rewrite is in `auto.risky` (hosting config), though adding a standard SPA rewrite is low-risk and reversible in one line.
- **Order:** `S1` → `S2` → `S3`.

## Stories

### S1 Embed config parser, iframe snippet builder, unit tests, and Firebase SPA rewrite — repo-tracked  size S  depends on: —
AC:
1. `src/lib/embed.ts` exports `isEmbedPath(pathname)`, `parseEmbedConfig(search)`, `buildEmbedUrl(origin, config)`, and `buildIframeSnippet(origin, config)` with safe defaults (`scale: 'year'`, `theme: 'auto'`, `variant: 'card'`, `transparent: false`).
2. `firebase.json` includes SPA rewrite `rewrites: [{ "source": "**", "destination": "/index.html" }]`.
3. `src/lib/embed.test.ts` covers path matching (`/embed`, `/embed/`, `/`), valid/invalid query params, URL serialization (omitting default params), and `<iframe>` snippet output for both variants.
4. `npm test && npx tsc --noEmit && npm run build` passes.

Test scenarios (qa):
- T1 [auto] Given valid, invalid, and default query strings When calling `parseEmbedConfig`, `buildEmbedUrl`, and `buildIframeSnippet` Then outputs match exact defaults and serialized params (AC 1, AC 3, AC 4).

### S2 Standalone `/embed` widget renderer (`card` & `compact`) with theme and transparent bg — repo-tracked  size S  depends on: S1
AC:
1. Navigating to `/embed` renders `EmbedView` with zero header/page chrome; `/` continues rendering the full app unchanged.
2. Both `card` and `compact` variants render live-updating progress with tabular numerals, signal-orange needle, and `role="progressbar"` ARIA attributes.
3. `?theme=light|dark|auto` and `?bg=transparent` apply before first paint (via `index.html`) and at runtime without modifying `localStorage['elapsed-theme']`.
4. Works with zero console errors in narrow iframe widths (`280px–680px`).

Test scenarios (qa):
- T1 [browser] Given `/embed?scale=month&theme=dark&variant=card` and `/embed?scale=day&theme=light&variant=compact&bg=transparent` When opened in browser Then each renders cleanly with correct theme, live tick, and zero overflow (AC 1, AC 2, AC 3, AC 4).

### S3 Embed code builder panel on main page with live preview and clipboard copy — repo-tracked  size S  depends on: S2
AC:
1. Main page renders a subtle `Embed widget` toggle below the main card that expands/collapses `EmbedPanel`.
2. Panel lets the user pick `scale`, `theme`, `variant`, and `transparent` background, displays a live visual preview matching `/embed`, and outputs the exact `<iframe>` snippet.
3. Clicking `Copy snippet` copies the snippet to clipboard and shows `Copied` feedback.
4. Clean responsive layout at `1440×900`, `768×1024`, and `375×812` in Light and Dark themes; `npm test && npx tsc --noEmit && npm run build` passes.

Test scenarios (qa):
- T1 [browser] Given `/` is open When expanding `Embed widget`, changing options, and clicking `Copy snippet` Then preview and iframe code update live and copy feedback appears with zero overflow (AC 1, AC 2, AC 3, AC 4).

## Decisions & open questions
- **Decision (2027-01-01):** Support two variants (`card` and `compact`), query params `scale`, `theme`, `variant`, `bg=transparent`, in-app Embed builder panel, and `/embed` route with Firebase Hosting SPA rewrite.
- **Open questions:** None.

## History
- 2027-01-01 — Initial spec drafted via `/feature-new`.
- 2027-01-01 — Status set to `specified` and added to `features/index.md` (tracked in repo, Focus disabled).
- 2027-01-01 — Shipped on `main` (PR #6: `/embed` route with `card`/`compact` variants, theme/transparent params, Firebase SPA rewrite, in-app `EmbedPanel` builder, 34 tests passing).
