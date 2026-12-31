# AsDrTuuRRtRASH65r

Next.js App Router project for the crash-game website.

## Project rules

- Work only on the `main` branch.
- Follow `ROADMAP.md` before every project task.
- Obtain explicit approval before each project-changing action.
- Never run or retain Supabase log queries/logs without specific permission.
- Never create a database table without specific approval.
- Never place Supabase secrets or service-role keys in GitHub or frontend code.
- Build the website and its admin panel progressively in the approved sequence.
- Do not begin game-engine functions until the owner declares the website finished and separately authorizes that stage.

## Technology

- Next.js 16 App Router
- React 19
- TypeScript
- Supabase (integration only when specifically authorized)

## Commands

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
```

## GitHub Actions

The `Project Validation` workflow runs ESLint and TypeScript checks for pushes and pull requests targeting `main`. It does not deploy the site.

## Roadmap

See [ROADMAP.md](./ROADMAP.md) for the mandatory rules and ordered development plan.
