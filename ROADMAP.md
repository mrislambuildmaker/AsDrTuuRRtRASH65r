# Crash Game Project Roadmap

> ## 🔴 MOST IMPORTANT — OWNER'S STRICT RULES
> 1. **Supabase logs and log queries:** Do not run, request, execute, or inspect any Supabase log query, log search, or log collection without the owner's explicit, task-specific permission. Do not save, store, collect, or retain logs unless the owner explicitly authorizes it.
> 2. **No unnecessary database tables:** Never create unnecessary tables. Create a table only when the owner explicitly requests/approves that specific table and its purpose.
> 3. **Follow the owner's instructions exactly:** Work only in the way the owner specifies. Do not add unsolicited suggestions, recommendations, or alternative approaches.
>
> These are top-priority rules and apply to every project stage and every person/tool working on the project. Explicit permission for one log query or one table does not authorize another.

## Project Rules — Must Be Followed

These rules are mandatory for every project task. They remain in force unless the project owner explicitly changes them.

1. **Follow the owner's instructions:** Work only on the task explicitly requested by the owner. Do not add unrelated work or unsolicited advice.
2. **Permission before every task:** Obtain explicit permission before each implementation, modification, deletion, deployment, database operation, or other project-changing action. Permission for one task does not authorize later tasks.
3. **Inspect before changing:** Before any implementation, inspect the current repository structure and the exact files/functions relevant to the requested task. Do not guess file paths, functions, causes, or required changes.
4. **Preserve existing work:** Do not alter existing files, functions, APIs, database objects, or logic unless the owner explicitly authorizes that exact change.
5. **Roadmap first:** Read this roadmap before starting every project task. Keep the roadmap updated in the same authorized task when the owner permits.
6. **Single branch only:** Use only the `main` branch. Do not create, use, or merge sub-branches.
7. **Deployment target:** Use GitHub Pages. Only the main project is to be deployed. Do not deploy previews, sub-projects, or alternate branches.
8. **Backend platform:** Use the Supabase project selected by the owner.
9. **Step-by-step workflow:** Work in the order listed below. Do not skip ahead without the owner's explicit instruction.
10. **Game engine starts only after the owner declares the site work finished:** Do not implement game-engine functions until the owner explicitly says the site's work is finished and separately authorizes starting the game-engine stage.
11. **Database and SQL:** Do not run SQL, migrations, schema changes, or other database mutations without explicit, task-specific permission.
12. **No unapproved actions:** Do not commit, push, deploy, install, configure, or change project settings without explicit permission for that action.
13. **Supabase key secrecy:** No Supabase project key or secret may be committed to GitHub or placed in frontend/client-side code. Do not expose secret/service-role keys in browser bundles, public environment variables, source files, or client configuration. Keep any required secrets only in an appropriately secured server-side environment, and only configure them with explicit owner authorization.
14. **Document every step:** Work step by step and record each authorized task's scope, inspected/changed resources, and verification outcome in this roadmap. Do not mark work complete unless it has actually been completed and verified.
15. **Admin panel in parallel sequence:** Develop the required admin panel progressively alongside the corresponding website stages, maintaining the same project sequence. Do not defer all admin-panel work until after the website, and do not jump ahead; each admin feature requires its own explicit approval.
16. **No assumptions about authorization:** A general project instruction does not authorize a specific code, database, secret, or deployment change. Obtain permission for each concrete task.

## Project Setup

- **GitHub repository:** `mrislambuildmaker/AsDrTuuRRtRASH65r`
- **Working branch:** `main` only
- **Frontend framework:** Next.js
- **Application directory:** `app/`
- **Backend platform:** Supabase
- **Deployment platform:** GitHub Pages
- **Game type:** Crash game

## Ordered Development Roadmap

All stages begin as **Not started**. A stage may be marked complete only after its authorized work is performed and verified. Admin-panel work is included progressively in the corresponding stages.

| Step | Stage | Scope | Status |
|---:|---|---|---|
| 1 | Repository and project baseline | Inspect repository, confirm main branch, document the agreed project structure and baseline. | Complete |
| 2 | Supabase project baseline | Confirm the selected Supabase project and inspect relevant existing configuration only when authorized; do not expose or place keys in GitHub/frontend code. | Not started |
| 3 | Next.js foundation | Establish the approved Next.js setup and `app/` foundation. | Complete |
| 4 | Application and admin foundations | Add only owner-approved website and admin-panel folders, files, shared components, types, and utilities. | In progress — website UI foundation added; admin-panel work not started |
| 5 | Crash game visual design | Build and verify the requested game interface without implementing game-engine behavior. | Not started |
| 6 | Supporting website and admin UI | Progressively build owner-approved website and corresponding admin-panel UI/features in sequence, including history, leaderboard, settings, and responsive layouts as requested. | Not started |
| 7 | Supabase integration for site and admin | Connect only approved frontend/server/admin features while preserving existing data and behavior and keeping secrets server-side. | Not started |
| 8 | Site completion checkpoint | Complete and verify the website and its required admin-panel work; wait for the owner to explicitly declare the site work finished. | Not started |
| 9 | Game engine | Locked until the owner says the site work is finished and explicitly authorizes this stage. | Locked — do not start early |
| 10 | Testing and verification | Test the authorized implementation and report results without unapproved changes. | Not started |
| 11 | Main-project deployment | Deploy only the approved main project from `main` to GitHub Pages after explicit deployment approval. | Not started |

## Current Baseline

- Root configuration now includes `package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.gitignore`, `.nvmrc`, and `.github/workflows/validate.yml`; `README.md` documents the project setup.
- The repository default branch is `main`.
- The selected Supabase project is `AsDrTuuRRtRASH65r` (`yhhzvsnkqzlbaimquhnk`) and was reported as `ACTIVE_HEALTHY` during the initial connection check.
- The `app/` application structure, database schema, and game-engine implementation are not yet established by this task.
- The final Next.js project structure must be inspected and agreed before files are added.
- Supabase keys have not been added to GitHub or frontend code as part of this roadmap update.

## Task Completion Record

For each authorized task, record:
- Date
- Requested task
- Exact files or resources inspected
- Exact files or resources changed
- Verification performed and result
- Commit reference, if a commit was explicitly authorized

Do not store unrelated logs, queries, or unnecessary operational details.


## Authorized Task Record — 2027-01-01

- **Requested task:** Complete the necessary main-root project configuration files and establish the GitHub Actions workflow.
- **Inspected:** `ROADMAP.md`, root directory listing on `main`, and existing `README.md`.
- **Created:** `package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.gitignore`, `.nvmrc`, and `.github/workflows/validate.yml`.
- **Updated:** `README.md` with project setup, commands, and workflow information.
- **Workflow scope:** Validation only (ESLint and TypeScript checks). No deployment workflow or deployment action was created.
- **Supabase/database:** No Supabase access, log query, SQL, table creation, or database operation was performed.
- **Verification:** GitHub root listing confirms the created root files. The first GitHub Actions validation attempt failed during the Node.js setup step; the workflow was updated to remove its npm cache setting while no lockfile exists. A successful run of the corrected workflow has not yet been confirmed.
- **Application code:** No `app/` pages, game UI, admin UI, or game-engine code was created in this task.

## Change Control

Any exception to these rules or any change in development order requires the owner's explicit instruction. If a requested task conflicts with a rule in this roadmap, stop and ask for clarification rather than making an assumption.


## Authorized Task Record — 2027-01-01 (UI component separation)

- **Requested task:** Separate the supplied Aviator HTML/CSS UI into the approved Next.js App Router component structure on `main`, leaving the existing Game Engine unchanged and outside this stage.
- **Inspected:** Current `main` tree and `ROADMAP.md`; uploaded `html.file` (81,840 bytes); original HTML body, CSS, and embedded JavaScript boundaries.
- **Created:** `app/layout.tsx`, `app/page.tsx`; layout, modal, game, tab, and shared markup components; `styles/original.css` and `styles/globals.css`.
- **Preservation:** Original CSS retained byte-for-byte. Inline event attributes and embedded JavaScript excluded from UI components. No game-engine function copied or modified.
- **Behavior scope:** Static UI component foundation only. Controls remain unwired until separately authorized behavior/game-engine stages; no backend or mock business logic introduced.
- **Supabase/database:** No Supabase, SQL, migration, table, key, or log operation performed.
- **Verification:** Source and stylesheet integrity checks passed before commit. Build/runtime checks were not run because dependency installation was not authorized.
- **Commit:** `19c0bf9ca82033dc0dcdcdbd8b085ae077e1d97e` (UI component foundation).

## Authorized Task Record — 2027-01-01 (GitHub Pages deployment)

- **Requested task:** Fix the deployment problem and deploy the main project to GitHub Pages.
- **Inspected:** `next.config.ts`, `.github/workflows/validate.yml`, `package.json`, build output.
- **Changed:** `next.config.ts` (added `basePath`), `.github/workflows/deploy.yml` (new), `ROADMAP.md`.
- **Verification:** Local production build succeeded and asset URLs use the base path. The live deployment result is shown in GitHub Actions.
- **Supabase/database:** No operation performed.

## Authorized Task Record — 2027-01-01 (component split from owner's HTML design)

- **Requested task:** Replace `app/`, `components/` and `styles/` with a split of the owner's HTML design, without changing the design, then deploy.
- **Changed:** `app/`, `components/`, `styles/` recreated; `lib/game/` added for the HTML file's script logic.
- **Verification:** lint (1 font warning), typecheck, build and a headless browser check of menus, tabs, modals and points play passed.
- **Supabase/database:** No operation performed.

## Authorized Task Record — 2027-01-01 (Stage shadow and grid visibility)

- **Requested task:** Remove the dark shadow appearing immediately above Slot 1 and reduce the Stage grid-line opacity.
- **Inspected:** `ROADMAP.md`, `styles/game-stage.css`, `lib/game/stage.ts`, `styles/control-panel.css`, `components/game/GameStage.tsx`, and the supplied screenshot.
- **Changed:** `styles/game-stage.css` — removed the Stage's external downward shadow while retaining its subtle inset highlight and border. `lib/game/stage.ts` — reduced grid stroke opacity from 0.15 to 0.07.
- **Preservation:** No Slot controls, bet behavior, game logic, slider effects, or other styles changed.
- **Verification:** Exact source rules checked before update; post-update source reread required. No browser visual test or build run in this task.

## Authorized Task Record — 2027-01-01 (Deeper red trail underlay)

- **Requested task:** Make the red color layer beneath the airplane's trail darker/deeper.
- **Inspected:** `ROADMAP.md` and `lib/game/stage.ts`; identified the trail fill gradient beneath the curve.
- **Changed:** `lib/game/stage.ts` — changed the under-trail gradient from bright red at 0.30/0.18 opacity to deeper red `rgba(190, 0, 36, 0.48)` and `rgba(190, 0, 36, 0.30)`.
- **Preservation:** Trail stroke/glow, airplane, multiplier colors, Stage grid, Aurora/Glacier effects, and game behavior were not changed.
- **Verification:** Re-read source and confirmed the new two gradient stops. No build or live visual test performed.
- **Commit:** `f7ad59c9b25074952765fc5d5c96d214af5aa836`.

## Authorized Task Record — 2027-01-01 (Dark trail fill matched to Stage)

- **Requested task:** Darken the translucent red fill beneath the airplane trail and blend it with the Stage border/background.
- **Inspected:** `ROADMAP.md`, `lib/game/stage.ts`, and `styles/game-stage.css`; identified the under-trail fill gradient and Stage background/border colors.
- **Changed:** `lib/game/stage.ts` — changed only the fill gradient to deep burgundy `rgba(105, 0, 26, 0.62)` / `rgba(105, 0, 26, 0.40)`, fading to transparent Stage-background color `rgba(11, 15, 23, 0)` at the bottom.
- **Preservation:** Airplane, bright trail stroke/glow, multiplier, grid, Stage border, slider effects, and game behavior unchanged.
- **Verification:** Re-read the updated source and confirmed the exact gradient stops. No build or live visual test performed.
- **Commit:** `0d4b79257f0d7fe27df7a6585027beb1bbb12004`.


## Authorized Task Record — 2027-01-01 (Recent results UI refinement)

- **Requested task:** Remove the “Recent Results (Last 10)” heading, remove bold styling from result pills, reduce pill size by 10%, show only the latest six results in the game history strip and recent-results popover, and use a styled chevron arrow control.
- **Inspected:** `ROADMAP.md`, `components/game/HistoryBar.tsx`, `components/game/RecentResultsPopover.tsx`, `lib/game/history.ts`, and `styles/history.css`.
- **Changed:** The two game UI components, the history renderer's display limits (six latest items), and the history stylesheet (normal font weight, 10% smaller pill typography/padding, SVG chevron with open-state rotation, and a close-only popover header).
- **Preservation:** Full-history rendering, stored game history, multiplier tier colors, game engine, APIs, and backend/database resources were not changed.
- **Verification:** Source files were updated on `main`; post-update reread/automated source checks pending. No build, browser visual test, SQL, or Supabase operation performed.


## Authorized Task Record — 2027-01-02 (History strip and expanded results layout)

- **Requested task:** Ensure all six latest results fit visibly in the compact top strip; make the expanded results card flatter by removing unnecessary header/spacing; remove its close button; show the latest 27 results when the arrow is opened.
- **Inspected:** Current `ROADMAP.md`, `components/game/HistoryBar.tsx`, `components/game/RecentResultsPopover.tsx`, `lib/game/history.ts`, and `styles/history.css`.
- **Changed:** `styles/history.css` — made the six top-strip pills share the available width with compact gaps and smaller in-strip typography; reduced expanded panel padding and removed unnecessary header spacing; enabled vertical scrolling if the expanded content exceeds its available height. `components/game/RecentResultsPopover.tsx` — removed the close button/header. `lib/game/history.ts` — expanded popover result limit from six to the latest 27; top strip remains limited to six.
- **Preservation:** Existing arrow toggle, six-result top strip data limit, full-history rendering, game state, multiplier tiers, game engine, APIs, and backend/database resources were not changed.
- **Verification:** Updated files reread from `main`; source checks confirm six-result strip, 27-result popover, and absence of the close control/header. No build or browser visual test performed.
- **Commits:** `c442967a107a60434b1049f63676317b932ecf23` (`lib/game/history.ts`); `470a7a976d8bc7f80d696cde619e72da7a8c26d4` (`components/game/RecentResultsPopover.tsx`); `2aeb7fa83086c490b9540829d56040d5bec35c89` (`styles/history.css`).


## Authorized Task Record — 2027-01-02 (Stage theme selector placement)

- **Requested task:** Move the Rays, Aurora, and Glacier controls to the Stage's bottom-right corner, remove their separate card/container appearance, and align them neatly with the Stage border.
- **Inspected:** Current `ROADMAP.md`, `components/game/GameStage.tsx`, and `styles/game-stage.css`. Confirmed the three buttons already share the `.stage-slider` wrapper and existing `setStageSlide` handlers.
- **Changed:** `styles/game-stage.css` only — positioned the wrapper at `right: 12px; bottom: 10px`; removed wrapper background, border, padding, rounded card and backdrop blur; made each button transparent and styled the active state with a thin accent underline.
- **Preservation:** `GameStage.tsx`, all three button labels and click handlers, stage rendering, canvas, and game logic remain unchanged.
- **Verification:** CSS block updated and post-update source reread/check pending. No build or browser visual test performed.
- **Commit:** `009e5647e10d54e1313272cc95d7745af601cfbc` (`styles/game-stage.css`).


## Authorized Task Record — 2027-01-02 (Slot currency label and bet cap)

- **Requested task:** Change Slot 1 and Slot 2 currency labels from PTS to BDT; retain minimum bet at 1; set maximum bet to 10,000 and reject values above the limit.
- **Authorization:** Owner explicitly authorized completion of website work and commencement of this specific Game Engine-stage change.
- **Inspected:** Current roadmap and the exact Slot UI, panel action, state constants, Auto Bet validation/display, Bet Limit modal, and amount-field component files.
- **Changed:** `components/game/ControlPanel.tsx`, `lib/game/panels.ts`, `lib/game/state.ts`, `lib/game/autobet.ts`, `lib/game/ui.ts`, and `components/modals/AmountField.tsx`.
- **Currency:** Replaced the Slot/Auto Bet-facing PTS labels and related bet/claim messages with BDT. No amount calculations, balance logic, payout logic, or UI layout was changed.
- **Limits:** `MIN_BET` remains 1; `MAX_BET` is now 10,000. Existing manual bet and Auto Bet validation use these shared constants, so values greater than 10,000 are rejected; amount stepper/scaling remains capped at the maximum.
- **Preservation:** No SQL, Supabase, database, API, wallet, or deployment operation performed. No unrelated game-engine behavior changed.
- **Verification:** All six changed files were fetched again from `main`; source checks confirm no remaining PTS labels in those files, BDT labels are present, and `MAX_BET = 10000`. No build or browser interaction test was run.
- **Commits:** `b56dfd2d5091a8cc1b9565df6f4c9189e47aba37` (`ControlPanel.tsx`); `7d4450b6fa6ae688a88dc25627a3fe8ba0f340b2` (`panels.ts`); `8f26dd58da90a794afe539ee98983f1f587a16bb` (`state.ts`); `d3811ee58035fdddd350e8f7ed6a5cf411454c28` (`autobet.ts`); `1d2a536614840cf0d27409e631be6b0a01114201` (`ui.ts`); `eb528dfa978410ab1f1c9028f2dfe709ffbf12d0` (`AmountField.tsx`).

## Authorized Task Record — 2027-01-02 (Game cards outer side spacing)

- **Requested task:** Remove unnecessary outer left/right empty spacing around the Result Card, Stage, Slot 1, and Slot 2 cards.
- **Inspected:** Current `ROADMAP.md`; `app/page.tsx`, `components/game/GameTab.tsx`, `components/game/HistoryBar.tsx`, `components/game/RecentResultsPopover.tsx`, `components/game/GameStage.tsx`, `components/game/ControlsGrid.tsx`, `components/game/ControlPanel.tsx`, `styles/layout.css`, `styles/history.css`, `styles/tabs.css`, `styles/base.css`, `styles/control-panel.css`, and `styles/game-stage.css`.
- **Finding:** The four requested game UI areas share the `.app-container` content gutter of 10px on each side. The individual cards do not need their internal padding changed.
- **Changed:** `styles/layout.css` only — expanded and offset only `#tab-game` by the existing 10px side gutter, so the game cards use the full available width. Other tabs retain the original container spacing.
- **Preservation:** Card internals, card heights, gaps, typography, controls, game logic, and other page layouts were not changed. No SQL, Supabase, database, API, wallet, or deployment operation performed.
- **Verification:** Source inspection confirmed the shared outer gutter and the game-only selector. Post-update source reread pending; no build or browser visual test run.
- **Commit:** `019b1b0b47d2afc959d2a029a6fcd443aaa6b371` (`styles/layout.css`).


## Authorized Task Record — 2027-01-02 (Game cards slight outer side gap)

- **Requested task:** Retain a small amount of outer side spacing around the Result Card, Stage, Slot 1, and Slot 2 instead of making the cards completely flush to the screen edges.
- **Authorization:** Owner explicitly approved the proposed 4px side gap refinement.
- **Inspected:** Current `ROADMAP.md` and `styles/layout.css` on `main`; confirmed the game-only width override and the parent container's 10px horizontal padding.
- **Changed:** `styles/layout.css` only — adjusted the game-tab expansion from 20px / -10px to 12px / -6px, leaving an effective 4px outer side gap while retaining the reduced spacing. Other tabs are unaffected.
- **Preservation:** No card internals, gaps between cards, layout of other tabs, game logic, APIs, or backend resources changed. No SQL, Supabase, database, or deployment operation performed.
- **Verification:** CSS and roadmap reread from `main` after the update. No build or browser visual test performed.
- **Commit:** `598f0c9260c5e01baf2d6c52ef76ca239197ee66` (`styles/layout.css`).


## Authorized Task Record — 2027-01-02 (Unified Stage, Result, and Header background)

- **Requested task:** Keep Header, Result strip, and Stage in their existing positions while removing their separate backgrounds and using the Stage's existing main background as one continuous shared card background.
- **Inspected:** Current roadmap and the exact app/page.tsx, styles/layout.css, styles/header.css, styles/history.css, and styles/game-stage.css files on main.
- **Changed:** app/page.tsx — wrapped the existing Header and app content in a shared .game-main-card without changing their order. styles/layout.css — applied the exact existing Stage background gradient, border, and rounded outer card to .game-main-card. styles/header.css — removed the Header's separate background and bottom border. styles/history.css — removed the Result strip's separate background and corner treatment. styles/game-stage.css — made the Stage background transparent and removed its separate border, radius, and shadow so the shared card background shows through.
- **Preservation:** Header, Result, and Stage ordering/positions, Stage height, history controls, Slot controls, click handlers, game behavior, and backend/database resources were not intentionally changed. No SQL, Supabase, logs, or deployment operation performed.
- **Verification:** Re-fetched the five changed files from main and checked the shared wrapper, matching Stage gradient, and transparent Header/Result/Stage surfaces. No build or browser visual test was run.
- **Commits:** d53ffbad66b2031da15b94c51883ee80bc88e12e, edb4078e8cc5d66f3ae9d648f9aaa58777b0bf76, adc15d37f1312b48a660d60cf19dc6339a6c71e5, a1126ec222bcc8665d87a1cba1e5d1b652083dc8, 11772d3d1bead7b64d461130143d26a63acd71af, 5c4d71f82f44574fae4a0a7b2849823a87215f54.


## Authorized Task Record — 2027-01-02 (Extend Stage grid through Header and Result)

- **Requested task:** Extend the existing Stage grid pattern continuously through the Result strip and Header while preserving the current grid design, color, opacity, and all existing UI positions.
- **Inspected:** Current roadmap; `lib/game/stage.ts`, `components/game/GameStage.tsx`, `components/game/GameRuntime.tsx`, `lib/game/engine.ts`, `styles/game-stage.css`, `styles/layout.css`, `styles/header.css`, `styles/history.css`, `styles/base.css`, and `app/page.tsx`.
- **Finding:** The animated grid is drawn into the Stage canvas with `rgba(148, 163, 184, 0.07)`; the Stage canvas also draws the airplane/trail and alternate stage effects. Extending that entire canvas would alter the game drawing area, so the grid was separated onto a dedicated shared-card canvas.
- **Changed:** `app/page.tsx` — added a decorative grid canvas inside the existing shared card. `lib/game/stage.ts` — sized that canvas to the shared card and draw the same existing animated grid there, while leaving airplane/trail and Stage effects on the original Stage canvas. `styles/layout.css` — placed the grid canvas behind the existing UI without changing layout dimensions or spacing. `lib/game/engine.ts` — observes shared-card size changes and resizes the grid canvas, with observer cleanup on unmount.
- **Preservation:** Existing grid stroke color/opacity, line spacing, wave motion parameters, Header/Result/Stage positions, Stage canvas dimensions, airplane/trail drawing, Stage effects, controls, game logic, and backend/database resources remain unchanged. No SQL, Supabase, logs, or deployment operation performed.
- **Verification:** Source-level checks and post-update reread performed for all changed files. No build or browser visual test performed.


## Authorized Task Record — 2027-01-02 (Liquid Waves shared-card background)

- **Requested task:** Remove the old animated Grid completely and use the owner-supplied Liquid Waves HTML background as the only background for the shared Header + Result + Stage card.
- **Authorization:** Owner explicitly approved implementation after confirming the old Grid must be removed entirely.
- **Inspected:** Current roadmap; app/page.tsx, styles/layout.css, lib/game/stage.ts, lib/game/engine.ts, components/game/GameStage.tsx, styles/game-stage.css, styles/header.css, and styles/history.css.
- **Changed:** Added components/game/LiquidWavesBackground.tsx with the supplied four wave layers, gradient background, corner glow, wave formulas, colors, stroke widths, shadow blur, and animation increment. Adapted canvas bounds and resize handling to the shared card instead of the full viewport. app/page.tsx mounts this canvas inside .game-main-card. styles/layout.css removes the former card gradient and positions the Liquid Waves canvas behind the existing UI. lib/game/stage.ts removes the old grid renderer and grid canvas sizing/drawing while preserving the airplane, trail, multiplier theme, and Rays/Aurora/Glacier drawing. lib/game/engine.ts observes the Stage canvas parent for resize handling instead of the deleted grid canvas.
- **Preservation:** Header, Result, Stage, and Slot layout/order; Header/Result styles; Stage effects; airplane/trail rendering; game state, betting behavior, and APIs were not intentionally changed. No SQL, Supabase, logs, or deployment operation performed.
- **Verification:** Source-level replacement guards passed before writes. Post-update reread and build/runtime verification pending.

## Authorized Task Record — 2027-01-02 (Header edges, round-synced waves, and Glacier snowfall)

- **Requested task:** Flatten the shared card's top corners; add a thin inset white line below the Header; animate Liquid Waves only during each active Flight and freeze them on Crash; make Glacier particles fall from the top of the full shared Header/Result/Stage card when Glacier is selected.
- **Inspected:** Current roadmap; `app/page.tsx`, `styles/layout.css`, `styles/header.css`, `components/game/LiquidWavesBackground.tsx`, `lib/game/engine.ts`, `lib/game/stage.ts`, and `styles/game-stage.css`.
- **Changed:** `styles/layout.css` — removed only the shared card's top corner rounding while retaining bottom rounding. `styles/header.css` — added a thin white divider inset from both screen edges. `components/game/LiquidWavesBackground.tsx` — tied wave motion to round-state events and added full-card Glacier snowfall beginning at the Header edge. `lib/game/engine.ts` — emits motion-state notifications at WAITING, Flight start, and Crash without changing bet, payout, or round calculations. `lib/game/stage.ts` — notifies the shared background when a stage theme is selected and leaves the Glacier haze in the Stage while moving its falling ice particles to the full-card background layer.
- **Preservation:** Existing Header content, game controls, bet/claim calculations, crash-point generation, multiplier/trail drawing, and backend/database resources were not intentionally changed. No SQL or Supabase operation performed.
- **Verification:** All changed source files were fetched again from `main` and inspected. Event names and handlers match across the engine, theme selector, and Liquid Waves component. A production build, GitHub Actions result, and browser visual test have not yet been confirmed.
- **Commits:** `1408138909b6ad38ea24d06f7d04e5c187960d1f` (top corners); `31d6d7557d3cda5c7ee79a286f212d660e628f47` (Header divider); `0bd360931ab3a8aa212fae7d6845a476868839d1` (Liquid Waves and Glacier layer); `394a2b363bd3ba68aae9b965571cda471e958735` (round motion signals); `a1bfb6fc71fc1e72df24b2f38fc0a5efdf480761` (Glacier theme signal and Stage haze).


## Authorized Task Record — 2027-01-02 (Glacier overlay and Header divider refinement)

- **Requested task:** Keep the Liquid Waves background visible without the dark Glacier Stage overlay; make the Header divider thinner and fade both ends so its endpoints are not visible.
- **Authorization:** Owner explicitly approved these two changes.
- **Inspected:** Current roadmap; `lib/game/stage.ts`, `styles/header.css`, `components/game/LiquidWavesBackground.tsx`, and `styles/game-stage.css`.
- **Changed:** `lib/game/stage.ts` — removed only the Glacier-specific Stage haze/overlay; Glacier falling particles remain in the shared Liquid Waves background component. `styles/header.css` — changed the divider to 0.5px, inset it 24px from both sides, and applied transparent edge fades.
- **Preservation:** Liquid Waves drawing/animation, Glacier snowfall, Rays/Aurora behavior, Header content, and game/betting logic remain unchanged. No database, SQL, Supabase, or deployment operation performed.
- **Verification:** Source-level guards matched the exact prior Glacier overlay and divider blocks before editing. Post-update reread/build/browser visual verification pending.


## Authorized Task Record — 2027-01-02 (Flat inset Header divider)

- **Requested task:** Keep the thin white divider below the Header flat and straight, with both ends inset farther inside the screen.
- **Inspected:** Current `ROADMAP.md`, `styles/header.css`, and `styles/layout.css` on `main`; verified the divider is the `header::after` pseudo-element.
- **Changed:** `styles/header.css` only for UI — moved the divider inset from 24px to 28px on both sides, retained its 0.5px thickness and subtle faded ends, and explicitly removed border radius and shadow so it remains flat.
- **Preservation:** Header content/layout, Liquid Waves background, Result/Stage, controls, game behavior, and backend resources were not changed. No SQL, Supabase, logs, or deployment operation performed.
- **Verification:** Exact prior CSS block matched before replacement; updated `styles/header.css` was fetched again and the new inset/flat styling confirmed. No build or browser visual test performed.
- **Commit:** `c7e553049b929dbf8960d5d3b8aa1d6c38748913`.


## Authorized Task Record — 2027-01-02 (Full-width Header divider)

- **Requested task:** Remove all left/right empty spacing from the thin white divider below the Header so it reaches both screen-side edges.
- **Authorization:** Owner explicitly approved the CSS correction and the commit.
- **Inspected:** Current `ROADMAP.md` and `styles/header.css` on `main`; confirmed the divider is `header::after` and its prior offsets were 28px on both sides.
- **Changed:** `styles/header.css` only — set `left: 0` and `right: 0`; retained the 0.5px thickness, flat square edges, no shadow, and subtle faded gradient.
- **Preservation:** No Header content, layout, Liquid Waves, Result/Stage, controls, game logic, backend, database, SQL, Supabase, logs, or deployment resources were changed.
- **Verification:** Exact CSS block matched before replacement; post-update fetch and source verification performed. No build or browser visual test performed.
- **Commit:** 488aadb601a64ce20e7540fb8579da25ea5c8cda.


## Authorized Task Record — 2027-01-02 (Stage theme labels and Slot bet amount formatting)

- **Requested task:** Reduce the Rays, Aurora, and Glacier labels by 50%; replace Slot 1/2 idle action text PLAY with BET; display fixed bet amounts with two decimal places (for example, 1.00 BDT).
- **Authorization:** Owner explicitly approved implementation.
- **Inspected:** Current roadmap and exact `styles/game-stage.css`, `components/game/ControlPanel.tsx`, and `lib/game/panels.ts` on `main`.
- **Changed:** `styles/game-stage.css` — reduced the three stage selector labels from 0.66rem to 0.33rem. `components/game/ControlPanel.tsx` — changed the initial Slot action label to BET, formatted quick-amount labels to two decimals, and set the initial amount display to 1.00. `lib/game/panels.ts` — changed the idle action label to BET and formatted the idle bet amount and stepper-selected amount to two decimals.
- **Preservation:** Stage selector positions and handlers, queued/cashout/auto action labels, bet validation, calculations, and game logic remain unchanged. No SQL, Supabase, logs, database, or deployment operation performed.
- **Verification:** Re-fetched all three changed files from `main`; source checks passed for the 50% label size reduction, BET labels, and two-decimal amount formatting. No build or browser visual test performed.
- **Commits:** `27643961ac38dc2b15d583b94d4ad998fbb0eda2` (`styles/game-stage.css`); `9a021cc25edcafef89de20d3f937617ac96154cc` (`components/game/ControlPanel.tsx`); `a6d398c2f27491f683c245ad1a9ef34484c1c718` (`lib/game/panels.ts`).


## Authorized Task Record — 2027-01-02 (Premium Slot card visual refinement)

- **Requested task:** Update Slot 1 and Slot 2 styling to better match the site's Liquid Waves / dark premium game interface, using design judgment.
- **Inspected:** Current `ROADMAP.md`, `components/game/ControlPanel.tsx`, `components/game/ControlsGrid.tsx`, `styles/control-panel.css`, `lib/game/panels.ts`, and `lib/game/state.ts` on `main`.
- **Changed:** `styles/control-panel.css` only — refined the Slot card to a dark translucent surface with a subtle border and inset highlight; softened the Manual/Auto Bet switch and amount stepper; restyled quick-amount chips; applied a red gradient to the idle BET button and restrained state-specific gradients for waiting, cashout, and Auto Bet.
- **Preservation:** Slot component structure, amount values and formatting, Manual/Auto Bet controls, button handlers, queued/cashout/auto states, bet validation, game calculations, APIs, and backend/database resources were not changed. No SQL, Supabase, logs, or deployment operation performed.
- **Verification:** Source-level CSS checks and a post-update reread are required; no build or browser visual test has been run.
- **Commit:** d26c95417c79ddabba30fa3abb207ee9c621000a.


## Authorized Task Record — 2027-01-02 (Menu game rules and responsive info cards)

- **Requested task:** Write accurate game rules for every menu option; format information with highlighted capsule labels and grid cards; match menu/modal button and text sizing to the responsive Home UI.
- **Authorization:** Owner explicitly approved the described five-file implementation and roadmap record.
- **Inspected:** Current roadmap; `components/layout/HamburgerMenu.tsx`, `styles/dropdown.css`, `styles/info-modal.css`, `lib/game/ui.ts`, `lib/game/state.ts`, `lib/game/engine.ts`, `lib/game/panels.ts`, `lib/game/autobet.ts`, and `components/modals/AutoBetModal.tsx`.
- **Changed:** `lib/game/ui.ts` — replaced inaccurate seeded-RNG/house-edge claims and outdated PLAY/points wording with implementation-aligned Fairness, Bet Limit, How To Play, and Terms content. `styles/info-modal.css` — added responsive two-column rule cards, capsule labels, highlighted values, step cards, terms cards, and Home UI-scaled typography. `components/layout/HamburgerMenu.tsx` — added a short Sound description while retaining its existing toggle. `styles/dropdown.css` — styled the Sound description and aligned menu typography with the existing UI scale. `ROADMAP.md` — recorded this authorized task.
- **Preservation:** Sound toggle handler/state, menu actions, modal open/close behavior, bet/claim logic, crash-point generation, Auto Bet logic, APIs, and backend/database resources were not changed. No SQL, Supabase, logs, or deployment operation performed.
- **Verification:** Source-level checks and post-update reread performed for all five files. No build or browser visual test performed.


## Authorized Task Record — 2027-01-02 (Menu font, drawer modals, and silent Sound toggle)

- **Requested task:** Replace the disliked menu/modal font; animate each information modal as a drawer sliding down from the top; stack Fairness and Bet Limit information vertically rather than in a side-by-side grid; remove the extra popup when Sound is toggled.
- **Inspected:** Current roadmap; `app/layout.tsx`, `styles/base.css`, `styles/info-modal.css`, `lib/game/ui.ts`, and `lib/game/audio.ts`.
- **Changed:** `app/layout.tsx` — load Manrope font weights 400–800. `styles/base.css` — apply Manrope as the global interface font. `styles/info-modal.css` — change the information modal to a centered full-width top drawer with downward slide/fade animation; change rule card layout to a single vertical column. `lib/game/ui.ts` — remove button-relative positioning and use the drawer CSS; update Fairness and Bet Limit markup to the vertical stack class. `lib/game/audio.ts` — remove only the Sound toggle toast call and its import; retain sound state, UI synchronization, audio initialization, and click handler.
- **Preservation:** Menu actions, modal content, close behavior, Sound ON/OFF state changes, sound playback logic, bet/claim behavior, game calculations, APIs, and backend/database resources were not otherwise changed. No SQL, Supabase, logs, or deployment operation performed.
- **Verification:** Post-update source reread and checks pending. No build or browser visual test performed.


## Authorized Task Record — 2027-01-02 (Slot, Stage, and header sizing refinement)

- **Requested task:** Increase the total visible height of Slot 1 and Slot 2 by 7%, reduce Stage height by 6%, and replace the Header PTS label with a white ৳ glyph inside a circular primary-red badge.
- **Inspected:** Current `ROADMAP.md`, `styles/control-panel.css`, `styles/game-stage.css`, `components/layout/Header.tsx`, `styles/header.css`, and `styles/base.css` for the primary-red design token.
- **Changed:** `styles/control-panel.css` — increased the Slot card vertical padding from 13px to 16.7px to produce the requested approximately 7% increase in the complete content-driven card height while retaining its width and layout. `styles/game-stage.css` — scaled all three responsive Stage height clamp values by 0.94. `components/layout/Header.tsx` — replaced only the PTS label with a circular ৳ marker while preserving the existing `totalPoints` element. `styles/header.css` — styled the marker with `var(--accent-red)` and white glyph; retained the existing points amount color.
- **Preservation:** Slot controls, amounts, bet handlers, game calculations, Stage rendering, Header menu behavior, points value/updates, APIs, and backend/database resources were not changed. No SQL, Supabase, logs, or deployment operation performed.
- **Verification:** Source-level target checks and post-update rereads performed. No build or browser visual measurement was available/performed; the Slot percentage is an approximate CSS sizing adjustment based on its content-driven height, while Stage clamp values are scaled exactly by 6%.
- **Commit:** Recorded after the authorized file updates.


## Authorized Task Record — 2027-01-02 (Stage overlay elements reduced by 20%)

- **Requested task:** Reduce the Stage overlay's `NEXT ROUND IN` label, multiplier display, progress bar width/height, and `FLEW AWAY!` label by 20%.
- **Authorization:** Owner explicitly approved the 20% reduction and the main-branch implementation.
- **Inspected:** Current `ROADMAP.md` and `styles/game-stage.css` on `main`; confirmed the exact CSS selectors and original dimensions.
- **Changed:** `styles/game-stage.css` — reduced `.status-label` font size from 0.84rem to 0.672rem and letter spacing from 1.8px to 1.44px (affecting both `NEXT ROUND IN` and `FLEW AWAY!`); scaled `.multiplier-display` responsive clamp values from 2.4rem / 8.6vw / 4.15rem to 1.92rem / 6.88vw / 3.32rem; reduced `.progress-track` width from 192px to 153.6px and height from 6px to 4.8px.
- **Preservation:** Overlay alignment/positioning, colors, progress fill behavior, animation, game state, betting logic, APIs, and backend/database resources were not changed. No SQL, Supabase, logs, or deployment operation performed.
- **Verification:** Exact CSS replacements were guarded for one occurrence each before the update. Post-update source reread is being performed; no build or browser visual test performed.
- **Commit:** `0fbc5c798e7526a4b2c5e89702a87bafefd19bee` (`styles/game-stage.css`).

## Authorized Task Record — 2027-01-02 (Visual-only bet activity bar)

- **Requested task:** Add a visual-only bar immediately below Slot 2 with three equal-width labels: `LIVE BETS`, `MY BETS`, and `TOP X`.
- **Authorization:** Owner explicitly approved implementation; interactions are not part of this task.
- **Inspected:** `ROADMAP.md`, `components/game/ControlsGrid.tsx`, and `styles/control-panel.css` on `main`.
- **Changed:** `components/game/ControlsGrid.tsx` — inserted a non-interactive three-section bar after the second Slot component. `styles/control-panel.css` — added a full-width dark translucent bar, subtle border, equal-width labels, and restrained center separator/highlight.
- **Preservation:** No buttons, click handlers, tab switching, betting behavior, game logic, APIs, or backend/database resources were changed. No SQL, Supabase, logs, or deployment operation performed.
- **Verification:** Source-level checks and post-update rereads performed for the inserted markup and CSS. No build or browser visual test performed.


## Authorized Task Record — 2027-01-02 (Standalone bet activity bar placement correction)

- **Requested task:** Correct the activity bar placement so it is not nested inside the Slot controls grid or visually joined to the Stage surface; keep it as a separate bar below Slot 2.
- **Authorization:** Owner explicitly approved this correction.
- **Inspected:** Current `ROADMAP.md`, `components/game/ControlsGrid.tsx`, `components/game/GameTab.tsx`, `styles/control-panel.css`, `styles/layout.css`, and `app/page.tsx` on `main`.
- **Changed:** `components/game/ControlsGrid.tsx` — removed the activity bar so this component contains only Slot 1 and Slot 2. `components/game/GameTab.tsx` — rendered the bar as a separate sibling immediately after `ControlsGrid`. `styles/control-panel.css` — gave the standalone bar its own opaque dark background, independent border and rounded corners, and retained three equal-width labels.
- **Preservation:** Slot cards, Stage component/background implementation, layout order, all click handlers, betting/game behavior, APIs, and backend/database resources were not changed. The bar remains visual-only; no interactions were added. No SQL, Supabase, logs, or deployment operation performed.
- **Verification:** Re-fetched all three changed source files from `main`. Confirmed the Slot grid contains only the two Slot components; the bar is a sibling after `ControlsGrid` in `GameTab`; and its CSS uses an opaque standalone background. No build or browser visual test performed.
- **Commits:** `bd4127bf8ff53a3390f8e65bee6a1652a8c6cc0e` (`ControlsGrid.tsx`); `358addecce48b57a350db706d5b8af33d8a32894` (`GameTab.tsx`); `f16ada9015756a6ba6220848abe21ec2c20cea6d` (`control-panel.css`).


## Authorized Task Record — 2027-01-02 (Activity bar moved outside the outer game card)

- **Requested task:** Place the visual-only LIVE BETS / MY BETS / TOP X bar completely outside and independent of the existing outer card containing Header, Result, Stage, and Slots.
- **Authorization:** Owner explicitly approved this exact placement correction after the previous two placements were incorrect.
- **Inspected:** Current `ROADMAP.md`, `app/page.tsx`, `components/game/GameTab.tsx`, `components/game/ControlsGrid.tsx`, `styles/control-panel.css`, `styles/layout.css`, `styles/base.css`, and `app/layout.tsx` on `main`. Confirmed the outer card is `.game-main-card` and the prior bar was still rendered inside it through `GameTab`.
- **Changed:** `components/game/GameTab.tsx` — removed the activity bar markup. `app/page.tsx` — rendered the same bar as a sibling immediately after the closing `.game-main-card` element and before `BottomNav`. `styles/control-panel.css` — made the bar independently sized and styled outside the card; used the adjacent card's active Game tab state to show it only on the Game tab.
- **Preservation:** The three labels and visual-only behavior are unchanged. No Slot, Stage, Result, Header, betting/game logic, APIs, database, Supabase, SQL, logs, or deployment resources were modified.
- **Verification:** Post-update source reread and source-level checks required to confirm the bar is outside `.game-main-card`, absent from `GameTab`, and hidden when another tab is active. No build or browser visual test performed.
