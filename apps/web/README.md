# apps/web

Frontend (React + Vite + Tailwind, deployed to Vercel).

Input screen (URL + goal + personas), a progress screen that checks every run every 2 seconds, and the report screen with a step-by-step screenshot timeline. Types and personas come from `@ghost-user/shared`.

From the repository root:

```
npm install
npm run dev --workspace=@ghost-user/web
```

By default the web app plays back the mock runs in `src/mocks` one step at a time, so no server is needed.

To use the real API, start the server and set `VITE_API_URL`. `/api` goes through the Vite proxy to `http://localhost:3000`:

```
npm run dev --workspace=@ghost-user/server
VITE_API_URL=/api npm run dev --workspace=@ghost-user/web
```

On PowerShell, run `$env:VITE_API_URL="/api"` first instead.

Owner: PM + frontend.
