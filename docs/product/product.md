# Elapsed (Year Progress) — Product Base

Updated: 2027-01-01

## Vision
A fast, minimalist web utility that shows the passage of time at a glance, starting with current year progress. Built to feel calm, accurate, and visually refined — easy to use personally, share with others, and eventually embed as a lightweight widget under a refreshed brand.

## Users
- **Primary:** The creator and general web visitors who want a quick check on how much of the year has passed.
- **Context:** Opened directly from a bookmark, new tab, or shared link on desktop or mobile; zero registration.
- **Frequency:** Occasional check-ins (weekly, monthly, or around milestones and year-end).

## Positioning
- **What it is:** A static, client-only micro-utility hosted on Firebase Hosting (`year-progresss.web.app`).
- **Success:** Fast load, accurate numbers, clean visual design worth using and sharing, minimal maintenance overhead.
- **Non-goals:** No user accounts or login, no backend or database, not a planner, habit tracker, or calendar app.

## Principles
1. **Instant clarity** — show the progress immediately on load with zero onboarding or chrome.
2. **Accuracy first** — handle leap years, local dates, and percentage math correctly.
3. **Lightweight by default** — keep everything client-side with minimal dependencies and maintenance.
4. **Visually intentional** — clean typography, balanced layout, ready for full rebranding and dark/light polish.
5. **Strict scope** — expand only around time-progress views, sharing, and embeddable widgets; never bloat into productivity/task management.

## Glossary
- **Year Progress:** Share of the current calendar year elapsed so far, continuous to the millisecond (`(now - startOfYear) / (startOfNextYear - startOfYear) * 100`, local time), shown as a percentage (four decimals, truncated) and progress bar.
- **Day of Year:** 1-based index of the current local date in the calendar year (`1–365`, or `1–366` in leap years), computed from calendar dates (`src/lib/progress.ts`).
- **Progress Bar:** Sharp horizontal precision bar (`src/components/ProgressReadout.tsx`) with ink fill, signal-orange leading needle, and `Q1 / Q2 / Q3 / Q4 / 100%` ticks.
- **Embeddable Widget** *(planned)*: Compact, standalone progress view embeddable on external pages or dashboards.

## Key Flows
1. **View live year progress:** Open `/` → see Elapsed mark & wordmark, `YEAR` scale, live ticking tabular percentage (`0.0000%–99.9999%`), year / day-of-year / days-left metadata, and precision progress bar with `Q1–Q4 / 100%` ticks (`src/App.tsx`, `src/components/ProgressReadout.tsx`, `src/hooks/useNow.ts`).
2. **Leap vs. common year calculation:** Render in a 365-day or 366-day year → total days and percentage reflect the real length of the year (`src/lib/progress.ts`).
3. **Switch Light/Dark theme:** Click header theme toggle → switches palette (`#F6F5F0` / `#0E0F12`), persists in `localStorage['elapsed-theme']`, and applies before first paint on reload (`src/hooks/useTheme.ts`, `index.html`).
4. **Responsive viewport rendering:** Open on mobile (`375×812`) or desktop (`1440×900`) → centered Swiss-grid card with zero horizontal overflow (`src/App.tsx`).
5. **Browser metadata, favicon & GitHub link:** Load app → tab shows `Elapsed — Year Progress`, `/logo.svg` favicon, light/dark `theme-color`, OG/Twitter tags (`index.html`), and header GitHub link (`myk-d/year-progress`).
