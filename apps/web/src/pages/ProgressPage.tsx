import { useEffect, useMemo, useState } from "react";
import { SCHEMA_VERSION } from "@ghost-user/shared";
import type { Report, Run, Target } from "@ghost-user/shared";
import type { LiveRun, RunsClient } from "../api/runs";
import { useRunPolling } from "../hooks/useRunPolling";
import StatusBadge from "../components/StatusBadge";
import Screenshot from "../components/Screenshot";
import { actionText } from "../components/actionText";
import Thought from "../components/Thought";
import { personaById } from "../mocks/personas";

interface Props {
  client: RunsClient;
  target: Target;
  personaIds: string[];
  onDone: (report: Report) => void;
  onBack: () => void;
}

function toReport(target: Target, runs: LiveRun[]): Report {
  const finished = runs as Run[];
  const succeeded = finished.filter((r) => r.status === "success").length;
  return {
    schema_version: SCHEMA_VERSION,
    report_id: finished[0]?.report_id ?? "report",
    target,
    created_at: new Date().toISOString(),
    run_ids: finished.map((r) => r.run_id),
    runs: finished,
    summary: `${succeeded} of ${finished.length} personas reached the goal.`,
  };
}

function ProgressCard({ personaId, run }: { personaId: string; run?: LiveRun }) {
  const persona = personaById(personaId);
  const last = run?.steps.at(-1);
  const limit = persona?.patience_steps;
  return (
    <article className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">{persona?.name ?? personaId}</h3>
        <StatusBadge status={run?.status ?? "queued"} />
      </div>
      <div className="mt-1 text-xs text-zinc-400">
        Step {run?.steps.length ?? 0}
        {limit ? ` of up to ${limit}` : ""}
      </div>
      {limit && (
        <div className="mt-2 h-1 rounded bg-zinc-800">
          <div
            className="h-1 rounded bg-sky-400 transition-all"
            style={{ width: `${Math.min(100, ((run?.steps.length ?? 0) / limit) * 100)}%` }}
          />
        </div>
      )}
      <div className="mt-3 flex gap-3">
        {last ? (
          <>
            <Screenshot step={last} className="h-20 w-32 shrink-0 rounded" />
            <div className="min-w-0 text-sm">
              <Thought step={last} className="text-zinc-200" />
              <p className="mt-1 text-xs text-zinc-500">→ {actionText(last)}</p>
            </div>
          </>
        ) : (
          <p className="text-sm text-zinc-500">Opening the site…</p>
        )}
      </div>
    </article>
  );
}

export default function ProgressPage({ client, target, personaIds, onDone, onBack }: Props) {
  const [runIds, setRunIds] = useState<string[]>([]);
  const [startError, setStartError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all(personaIds.map((id) => client.start(target, id)))
      .then((started) => !cancelled && setRunIds(started.map((s) => s.run_id)))
      .catch((e) => !cancelled && setStartError(e instanceof Error ? e.message : String(e)));
    return () => {
      cancelled = true;
    };
  }, [client, target, personaIds]);

  const { runs, error, done } = useRunPolling(client, runIds);
  const byPersona = useMemo(
    () => Object.fromEntries(Object.values(runs).map((r) => [r.persona_id, r])),
    [runs],
  );

  useEffect(() => {
    if (done) onDone(toReport(target, runIds.map((id) => runs[id])));
  }, [done, onDone, target, runIds, runs]);

  return (
    <div className="space-y-6">
      <button onClick={onBack} className="text-sm text-zinc-400 hover:text-zinc-100">
        ← Cancel
      </button>
      <section className="space-y-1">
        <div className="text-xs text-zinc-500">{target.url}</div>
        <h1 className="text-2xl font-semibold">{target.goal}</h1>
        <p className="text-sm text-zinc-400">
          {personaIds.length} ghost users are trying this now. The page checks in every 2 seconds.
        </p>
      </section>
      {(startError || error) && (
        <p role="alert" className="rounded border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">
          {startError ? `Could not start the runs: ${startError}` : `Lost contact with the server, retrying: ${error}`}
        </p>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        {personaIds.map((id) => (
          <ProgressCard key={id} personaId={id} run={byPersona[id]} />
        ))}
      </div>
    </div>
  );
}
