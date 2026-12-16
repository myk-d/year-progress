# QA Regression Checklist

Updated: 2026-12-16

> No automated tests exist yet (`src/` has no `*.test.*` files). Required build gate: `npx tsc --noEmit && npm run build`.

## 1. View year progress
- **Mode:** `browser`
- **Automated coverage:** none
- **Steps:**
  1. Open `/` in a browser.
  2. Inspect the centered card and console/network output.
- **Expected:**
  - Logo SVG renders with no broken image.
  - Heading shows `<currentYear> Year Progress`.
  - Date matches local today in `DD.MM.YYYY` format.
  - Fraction shows `<dayOfYear>/<365|366>`.
  - Percentage matches `(dayOfYear / daysInYear) * 100` formatted with `%` *(known bug in `src/App.tsx:28`: currently omits `* 100`)*.
  - Progress bar renders filled (`#001247`) and remaining (`#adebff`) segments proportional to `dayOfYear / daysInYear`.
  - Zero console errors or failed asset requests.

## 2. Leap vs. common year calculation
- **Mode:** `auto` (unit test recommended when Jest suite is added) / `manual`
- **Automated coverage:** none
- **Steps:**
  1. Verify calculation with a date in a common year (e.g., 2026-12-31) and a leap year (e.g., 2024-12-31).
- **Expected:**
  - Common year uses `365` total days (`365/365`, 100% bar width).
  - Leap year uses `366` total days (`366/366`, 100% bar width).

## 3. Responsive viewport rendering
- **Mode:** `browser`
- **Automated coverage:** none
- **Steps:**
  1. Resize viewport to `1440×900`, `1024×768`, and `390×844`.
  2. Inspect layout alignment and scrollbars.
- **Expected:**
  - Main progress block stays centered vertically and horizontally.
  - Progress bar (`w-80`, 320px) fits inside `390px` mobile width without horizontal overflow.
  - Fixed bottom-right footer icons do not overlap the progress bar on standard mobile/desktop heights.

## 4. External footer links
- **Mode:** `browser`
- **Automated coverage:** none
- **Steps:**
  1. Inspect the two icon links in the bottom-right corner (`src/App.tsx`).
  2. Verify `href`, `target="_blank"`, and `rel="noreferrer"`.
- **Expected:**
  - Beaver icon links to `https://quirksymbols.web.app/`.
  - GitHub icon links to the project repository *(currently `https://github.com/Mykola-Dzoban/year-progress`)* and opens in a new tab.

## 5. Browser metadata & favicon
- **Mode:** `browser`
- **Automated coverage:** none
- **Steps:**
  1. Load `/` and inspect `<head>` / browser tab.
- **Expected:**
  - Document title is `Year Progress by MD`.
  - Favicon loads `/logo.svg` (HTTP 200).
  - `<meta name="theme-color" content="#FAFEFF">` is present.
