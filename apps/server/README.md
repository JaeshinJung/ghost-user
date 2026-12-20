# apps/server

API and agent engine (Node + Fastify + Playwright, one container on Render or Fly.io).

- `POST /runs`, `GET /runs/:id`
- Engine loop: screenshot + numbered element list → LLM picks an action → action guard → execute
- Stores steps and screenshots in Supabase

Owners: agent engine, backend + deploy.
