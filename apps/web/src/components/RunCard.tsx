import type { Run } from "@ghost-user/shared";
import Timeline from "./Timeline";
import StatusBadge from "./StatusBadge";
import { personaById } from "../mocks/personas";

export default function RunCard({ run }: { run: Run }) {
  const persona = personaById(run.persona_id);

  return (
    <article className="rounded-lg border border-zinc-800 bg-zinc-900">
      <div className="flex items-start justify-between gap-4 border-b border-zinc-800 p-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-semibold">{persona?.name ?? run.persona_id}</h3>
            <StatusBadge status={run.status} />
          </div>
          <p className="mt-1 text-sm text-zinc-300">{run.summary}</p>
        </div>
        <dl className="grid shrink-0 grid-cols-3 gap-4 text-right text-xs text-zinc-400">
          <div>
            <dt>Steps</dt>
            <dd className="text-sm text-zinc-100">{run.metrics.steps}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd className="text-sm text-zinc-100">{Math.round(run.duration_ms / 1000)}s</dd>
          </div>
          <div>
            <dt>Cost</dt>
            <dd className="text-sm text-zinc-100">${run.metrics.cost_usd.toFixed(2)}</dd>
          </div>
        </dl>
      </div>

      {run.stuck_points.map((sp) => (
        <div key={`${sp.type}-${sp.step_index}`} className="border-b border-zinc-800 bg-red-500/5 p-4 text-sm">
          <div className="text-xs font-medium uppercase tracking-wide text-red-300">
            Stuck at step {sp.step_index} · {sp.severity}
          </div>
          <p className="mt-1">{sp.reason}</p>
          <p className="mt-1 text-zinc-400">Fix: {sp.suggestion}</p>
        </div>
      ))}

      <Timeline run={run} />
    </article>
  );
}
