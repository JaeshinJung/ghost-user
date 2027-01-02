import type { Run, RunStatus, Target } from "@ghost-user/shared";
import { mockRuns } from "../mocks/report";

// The contract only has final statuses. The server can also answer these while a run is going.
export type LiveStatus = RunStatus | "queued" | "running";
export type LiveRun = Omit<Run, "status"> & { status: LiveStatus };

const finalStatuses: LiveStatus[] = ["success", "stuck", "gave_up", "blocked", "timeout", "error"];
export const isFinal = (status: LiveStatus) => finalStatuses.includes(status);

export interface RunsClient {
  mode: "live" | "mock";
  start(target: Target, personaId: string): Promise<{ run_id: string; status: LiveStatus }>;
  get(runId: string): Promise<LiveRun>;
}

async function json<T>(res: Response): Promise<T> {
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}

export function httpClient(baseUrl: string): RunsClient {
  return {
    mode: "live",
    start: (target, personaId) =>
      fetch(`${baseUrl}/runs`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ target, persona_id: personaId }),
      }).then((res) => json(res)),
    get: (runId) => fetch(`${baseUrl}/runs/${encodeURIComponent(runId)}`).then((res) => json(res)),
  };
}

// Plays the mock runs back one step at a time so the progress screen works without a server.
export function mockClient(stepMs = 1500): RunsClient {
  const startedAt = new Map<string, number>();
  return {
    mode: "mock",
    async start(_target, personaId) {
      const run = mockRuns.find((r) => r.persona_id === personaId);
      if (!run) throw new Error(`No mock run for ${personaId}`);
      startedAt.set(run.run_id, Date.now());
      return { run_id: run.run_id, status: "queued" };
    },
    async get(runId) {
      const run = mockRuns.find((r) => r.run_id === runId);
      const start = startedAt.get(runId);
      if (!run || start === undefined) throw new Error(`Unknown run ${runId}`);
      const shown = Math.floor((Date.now() - start) / stepMs);
      if (shown >= run.steps.length) return run;
      return {
        ...run,
        status: shown === 0 ? "queued" : "running",
        steps: run.steps.slice(0, shown),
        stuck_points: [],
        summary: "",
        duration_ms: Date.now() - start,
      };
    },
  };
}

const apiUrl = import.meta.env?.VITE_API_URL;
export const runsClient: RunsClient = apiUrl ? httpClient(apiUrl) : mockClient();
