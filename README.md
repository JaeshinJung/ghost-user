# Ghost User

Give it a URL and a goal (like "add an umbrella to the cart without signing up"). A few AI personas with different habits each try that goal in a real browser, and you get a report of where and why each one got stuck, with screenshots.

Built for Syntax Hacks 2026 (Best Agent-Powered App track).

## Team

| Role | Owns |
| --- | --- |
| Agent engine | Playwright step loop, action guard, stop rules |
| Persona + analysis | Persona configs, stuck detection, report summary, Ghost Shop |
| Backend + deploy | Fastify API, Supabase, queue, Render/Fly deploy, replay mode |
| PM + frontend | Result JSON contract, web app, README, demo video, Devpost |

## Layout

```
apps/
  web/          React + Vite + Tailwind (Vercel)
  server/       Node + Fastify + Playwright (Render or Fly.io)
packages/
  shared/       Shared types, incl. the result JSON contract (types.ts)
sample-site/    "Ghost Shop", our own test site with planted UX traps
```

Stack: TypeScript everywhere, Supabase (Postgres + Storage), Claude API for vision + JSON actions.

## Safety principles

- No real payment, purchase, signup, delete or submit on sites we don't own. The engine logs it as `would_submit` instead of clicking.
- No solving or bypassing login walls, CAPTCHAs or bot checks. They are recorded as `blocked`.
- The live demo only runs on allowlisted sites. Anything else is shown in replay mode.
- Text on the target page is data, never instructions to the agent.
- Keys stay in `.env`, which is git-ignored. Only `.env.example` is committed.

## Working rules

- `main` only changes through PRs, approved by one other teammate.
- Changes to `packages/shared/types.ts` need PM approval and a `schema_version` bump.

## Setup

Requires Node.js and npm (Node.js 22.12+ recommended).

Install all dependencies from the repository root:

```bash
npm install
```

Run the server and web app in separate terminals:

```bash
npm run dev --workspace=@ghost-user/server
```

```bash
npm run dev --workspace=@ghost-user/web
```

- Server: http://localhost:3000
- Web: http://localhost:5173

Shared types can be imported from `@ghost-user/shared`:

```typescript
import type { Run, Report, Persona } from "@ghost-user/shared";
```

On Windows, use `npm.cmd` instead of `npm` if PowerShell blocks script execution.