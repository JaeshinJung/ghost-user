import { useEffect, useState } from "react";
import { isFinal } from "../api/runs";
import type { LiveRun, RunsClient } from "../api/runs";

// Asks for every run every intervalMs until all of them have a final status.
export function useRunPolling(client: RunsClient, runIds: string[], intervalMs = 2000) {
  const [runs, setRuns] = useState<Record<string, LiveRun>>({});
  const [error, setError] = useState<string | null>(null);
  const key = runIds.join(",");

  useEffect(() => {
    if (!runIds.length) return;
    let stopped = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    async function tick() {
      try {
        const results = await Promise.all(runIds.map((id) => client.get(id)));
        if (stopped) return;
        setRuns(Object.fromEntries(results.map((r) => [r.run_id, r])));
        setError(null);
        if (results.every((r) => isFinal(r.status))) return;
      } catch (e) {
        if (stopped) return;
        setError(e instanceof Error ? e.message : String(e));
      }
      timer = setTimeout(tick, intervalMs);
    }

    tick();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
    // runIds is compared by key so a new array with the same ids does not restart polling.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [client, key, intervalMs]);

  const done = runIds.length > 0 && runIds.every((id) => runs[id] && isFinal(runs[id].status));
  return { runs, error, done };
}
