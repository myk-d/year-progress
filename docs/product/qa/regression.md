# QA Regression Checklist

Updated: 2027-01-01

> Unit tests: `npm test` (`src/lib/progress.test.ts`, `src/hooks/useNow.test.ts`). Required build gate: `npx tsc --noEmit && npm run build`.

## 1. View year progress
- **Mode:** `browser`
- **Automated coverage:** calculation and clock only (unit tests); page rendering none
- **Steps:**
  1. Open `/` in a browser.
  2. Inspect the centered card and console/network output.
- **Expected:**
  - Logo SVG renders with no broken image.
  - Heading shows `<currentYear> Year Progress`.
  - Date matches local today in `DD MMM YYYY` format.
  - Fraction shows `<dayOfYear>/<365|366>`.
  - Percentage matches the share of the year elapsed by time (0–100, four decimals, `%`) and updates every second without reload.
  - Progress bar renders filled (`#001247`) and remaining (`#adebff`) segments proportional to the percentage.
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
  1. Resize viewport to `1440×900`, `1024×768`, and `390×844`.
  2. Inspect layout alignment and scrollbars.
- **Expected:**
  - Main progress block stays centered vertically and horizontally.
  - Progress bar (`w-80`, 320px) fits inside `390px` mobile width without horizontal overflow.
  - No fixed bottom-right footer links or external icons are rendered.

## 4. Browser metadata & favicon
- **Mode:** `browser`
- **Automated coverage:** none
- **Steps:**
  1. Load `/` and inspect `<head>` / browser tab.
- **Expected:**
  - Document title is `Year Progress by MD`.
  - Favicon loads `/logo.svg` (HTTP 200).
  - `<meta name="theme-color" content="#FAFEFF">` is present.
