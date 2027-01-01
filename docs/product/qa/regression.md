# QA Regression Checklist

Updated: 2027-01-01

> Unit tests: `npm test` (`src/lib/progress.test.ts`, `src/hooks/useNow.test.ts`, `src/hooks/useTheme.test.ts`). Required build gate: `npx tsc --noEmit && npm run build`.

## 1. View year progress
- **Mode:** `browser`
- **Automated coverage:** calculation and clock only (unit tests); page rendering none
- **Steps:**
  1. Open `/` in a browser.
  2. Inspect the centered card and console/network output.
- **Expected:**
  - Elapsed SVG mark + `ELAPSED` wordmark and `YEAR` scale render in `<header>`.
  - Metadata shows `<currentYear> · DAY <dayOfYear> / <365|366>` and `<DD MMM YYYY> · <daysLeft>D LEFT`.
  - Percentage matches the share of the year elapsed by time (0–100, four decimals truncated, `%`) and updates every second without reload.
  - Precision progress bar (`role="progressbar"`) renders ink fill, signal-orange needle, and `Q1 / Q2 / Q3 / Q4 / 100%` ticks.
  - Zero console errors or failed asset requests.

## 2. Leap vs. common year calculation
- **Mode:** `auto`
- **Automated coverage:** `src/lib/progress.test.ts`
- **Steps:**
  1. Verify calculation with a date in a common year (e.g., 2026-12-31) and a leap year (e.g., 2024-12-31).
- **Expected:**
  - Common year uses `365` total days (`365/365`, bar width just under or at 100%).
  - Leap year uses `366` total days (`366/366`, bar width just under or at 100%).

## 3. Responsive viewport rendering
- **Mode:** `browser`
- **Automated coverage:** none
- **Steps:**
  1. Resize viewport to `1440×900`, `768×1024`, and `375×812`.
  2. Inspect layout alignment and scrollbars.
- **Expected:**
  - Centered instrument card (`max-w-[680px]`) fits cleanly at all viewports with zero horizontal overflow.
  - Metadata stacks cleanly below the hero percentage on narrow mobile screens.

## 4. Light/Dark theme persistence
- **Mode:** `auto` + `browser`
- **Automated coverage:** `src/hooks/useTheme.test.ts` (`npm test`)
- **Steps:**
  1. Click the theme toggle button in the header, then reload `/`.
- **Expected:**
  - Theme switches immediately between Light (`#F6F5F0`) and Dark (`#0E0F12`), persists in `localStorage['elapsed-theme']`, and reloads without theme flash.

## 5. Browser metadata, favicon & GitHub link
- **Mode:** `browser`
- **Automated coverage:** none
- **Steps:**
  1. Load `/` and inspect `<head>` and header GitHub link.
- **Expected:**
  - Document title is `Elapsed — Year Progress`, favicon loads `/logo.svg` (HTTP 200), light/dark `theme-color` and OG/Twitter tags are present.
  - Header GitHub icon links to `https://github.com/myk-d/year-progress` with `target="_blank" rel="noreferrer"`.
