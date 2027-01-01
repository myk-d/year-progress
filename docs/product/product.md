# Year Progress — Product Base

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
- **Progress Bar:** Two-segment horizontal bar (`src/App.tsx`) representing elapsed (`#001247`) vs. remaining (`#adebff`) portion of the year.
- **Embeddable Widget** *(planned)*: Compact, standalone progress view embeddable on external pages or dashboards.

## Key Flows
1. **View year progress:** Open `/` → see logo, `<year> Year Progress` title, today's date (`DD MMM YYYY`), `day/total`, percentage, and filled progress bar; values refresh every second (`src/App.tsx`, `src/hooks/useNow.ts`).
2. **Leap vs. common year calculation:** Render in a 365-day or 366-day year → total days and percentage reflect the real length of the year (`src/lib/progress.ts`).
3. **Responsive viewport rendering:** Open on mobile (`390×844`) or desktop (`1440×900`) → centered full-height layout (`h-svh`) with no horizontal overflow (`src/App.tsx`).
4. **Browser metadata & favicon:** Load app → tab shows `Year Progress by MD`, `public/logo.svg` favicon, and `#FAFEFF` theme color (`public/index.html`).
