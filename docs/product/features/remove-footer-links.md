# Remove Footer Links

Status: shipped Epic: — (repo-tracked) Updated: 2026-12-16

## Summary

Remove the fixed bottom-right footer containing the Quirk Symbols and GitHub links from the Year Progress UI (`src/App.tsx`), delete the unused Quirk Symbols asset (`src/assets/beaver.svg`), and remove those links from `README.md`. Keep `src/assets/github.svg` in the repository for reuse during the upcoming rebranding.

## Why

- **For whom:** Anyone opening Year Progress for a quick glance at the current year's progress (see `docs/product/product.md`).
- **Job:** Present the year progress with zero visual distractions or unrelated outbound links.
- **Value:** Cleans up the screen to match the minimalist product principle and prepares a blank canvas for the upcoming rebranding and embeddable widget work.
- **Success signals:** Zero outbound links rendered on `/`; clean viewport with no fixed corner chrome; no broken imports or build warnings.

## Users & scenarios

- **Primary user:** Creator and web visitors opening `/` on desktop or mobile.
- **Today:** A fixed bottom-right bar (`src/App.tsx:47-54`) displays two icons linking to Quirk Symbols and an outdated GitHub URL (`Mykola-Dzoban/year-progress`), adding visual clutter unrelated to year progress.
- **After:** Opening `/` shows only the centered year progress card on a clean viewport.

## Requirements

1. Remove the fixed bottom-right footer container (`fixed bottom-4 right-4`) and both anchor links (`https://quirksymbols.web.app/` and `https://github.com/Mykola-Dzoban/year-progress`) from `src/App.tsx`.
2. Remove the `beaver` and `github` imports from `src/App.tsx`.
3. Delete the unused `src/assets/beaver.svg` file.
4. Keep `src/assets/github.svg` in the repository untouched so it can be reused during the upcoming rebranding (along with the current repo URL `https://github.com/myk-d/year-progress`).
5. Remove the Quirk Symbols and GitHub links from the "Links to Projects" section in `README.md`.

**Out of scope:**

- Fixing the percentage calculation bug in `src/App.tsx:28` (separate task).
- Rebranding, layout redesign, or placing the GitHub link in a new location.
- Changing any other `README.md` sections beyond removing the Quirk Symbols and GitHub project links.

## UX

- **Flow:** User opens `/` on desktop (`1440×900`, `1024×768`) or mobile (`390×844`) → sees only the centered logo, year heading, date, day count, percentage, and progress bar.
- **States:** Static single-state screen; no loading, empty, or error states affected.
- **Visual & a11y impact:** Removes fixed corner elements that could overlap content on short viewports and removes two non-essential tab stops.

## Copy

No new UI copy is added. Existing copy in `src/App.tsx` remains unchanged.

## Technical approach

- **Files touched:** `src/App.tsx` (edit), `src/assets/beaver.svg` (delete), `README.md` (edit).
- **Retained asset:** `src/assets/github.svg` stays in `src/assets/` (unused by `src/App.tsx` until rebranding; verify `npm run build` / ESLint does not warn on unimported files — it only checks imported ones).
- **Risks:** None; purely subtractive UI and doc change. Check `src/assets/images.d.ts` only declares `*.svg` module typing (no per-file references to `beaver.svg`).
- **Story sizing & automation:** Single story `S1`, size **S**, no dependencies, safe for `/factory-run` (`auto`).

## Stories

### S1 Remove Quirk Symbols and GitHub footer links from UI and README — repo-tracked size S depends on: —

AC:

1. `src/App.tsx` no longer renders the `fixed bottom-4 right-4` container or any links to `quirksymbols.web.app` or `github.com`.
2. `src/App.tsx` no longer imports `beaver.svg` or `github.svg`.
3. `src/assets/beaver.svg` is deleted from the repository.
4. `src/assets/github.svg` remains present in `src/assets/`.
5. `README.md` no longer lists the Quirk Symbols or GitHub links in "Links to Projects".
6. `npx tsc --noEmit && npm run build` passes with zero errors and no new warnings.

Test scenarios (qa):

- T1 [browser] Given the app is loaded at `/` on `1440×900` and `390×844` When inspecting the page Then only the centered year progress card is rendered, with no fixed bottom-right icons and no links to Quirk Symbols or GitHub (AC 1).
- T2 [auto] Given the updated repository When checking `src/assets/` and `README.md` Then `src/assets/beaver.svg` does not exist, `src/assets/github.svg` exists, and `README.md` has no Quirk Symbols / GitHub entries in "Links to Projects" (AC 2, AC 3, AC 4, AC 5).
- T3 [auto] Given the updated codebase When running `npx tsc --noEmit && npm run build` Then both commands exit 0 with no TypeScript or ESLint errors (AC 6).

_(Regression update on ship: remove Flow 4 "External footer links" from `docs/product/qa/regression.md` and update `docs/product/product.md` Key Flows + `docs/product/features/index.md`.)_

## Decisions & open questions

- **Decision (2026-12-16):** Keep `src/assets/github.svg` in the repo for reuse in the upcoming rebranding; delete `src/assets/beaver.svg`.
- **Decision (2026-12-16):** Remove the Quirk Symbols and GitHub links from `README.md` in the same story.
- **Open questions:** None.

## History

- 2026-12-16 — Initial spec drafted via `/feature-new`.
- 2026-12-16 — Status set to `specified` and added to `features/index.md` (tracked in repo, Focus disabled).
- 2026-12-16 — Implemented S1 on branch `md/remove-footer-links`; status set to `shipped`.
