# Crash Game Project Roadmap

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
10. **Game engine last:** Do not implement game-engine functions until all preceding project stages are completed and the owner explicitly authorizes the game-engine stage.
11. **Database and SQL:** Do not run SQL, migrations, schema changes, or other database mutations without explicit, task-specific permission.
12. **No unapproved actions:** Do not commit, push, deploy, install, configure, or change project settings without explicit permission for that action.

## Project Setup

- **GitHub repository:** `mrislambuildmaker/AsDrTuuRRtRASH65r`
- **Working branch:** `main` only
- **Frontend framework:** Next.js
- **Application directory:** `app/`
- **Backend platform:** Supabase
- **Deployment platform:** GitHub Pages
- **Game type:** Crash game

## Ordered Development Roadmap

All stages begin as **Not started**. A stage may be marked complete only after its authorized work is performed and verified.

| Step | Stage | Scope | Status |
|---:|---|---|---|
| 1 | Repository and project baseline | Inspect repository, confirm main branch, document the agreed project structure and baseline. | In progress |
| 2 | Supabase project baseline | Confirm the selected Supabase project and inspect relevant existing configuration only when authorized. | Not started |
| 3 | Next.js foundation | Establish the approved Next.js setup and `app/` foundation. | Not started |
| 4 | Application structure | Add only owner-approved folders, files, shared components, types, and utilities. | Not started |
| 5 | Crash game visual design | Build and verify the requested game interface without implementing game-engine behavior. | Not started |
| 6 | Supporting UI | Build owner-approved interface elements such as history, leaderboard, settings, and responsive layouts. | Not started |
| 7 | Supabase integration | Connect only the approved frontend/backend features while preserving existing data and behavior. | Not started |
| 8 | Game engine | Implement game-engine functions only after steps 1–7 are completed and the owner gives explicit approval. | Locked — do not start early |
| 9 | Testing and verification | Test the authorized implementation and report results without unapproved changes. | Not started |
| 10 | Main-project deployment | Deploy only the approved main project from `main` to GitHub Pages after explicit deployment approval. | Not started |

## Current Baseline

- The connected GitHub repository currently contains `README.md` at its root.
- The repository default branch is `main`.
- The selected Supabase project is `AsDrTuuRRtRASH65r` (`yhhzvsnkqzlbaimquhnk`) and was reported as `ACTIVE_HEALTHY` during the initial connection check.
- No application structure, database schema, or game-engine implementation is assumed to exist.
- The final Next.js project structure must be inspected and agreed before files are added.

## Task Completion Record

For each authorized task, record:
- Date
- Requested task
- Exact files or resources inspected
- Exact files or resources changed
- Verification performed and result
- Commit reference, if a commit was explicitly authorized

Do not store unrelated logs, queries, or unnecessary operational details.

## Change Control

Any exception to these rules or any change in development order requires the owner's explicit instruction. If a requested task conflicts with a rule in this roadmap, stop and ask for clarification rather than making an assumption.
