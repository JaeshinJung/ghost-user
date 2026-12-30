import type { Run, Step } from "@ghost-user/shared";
import StatusBadge from "./StatusBadge";
import { personaById } from "../mocks/personas";

function actionText(step: Step) {
  const a = step.action;
  switch (a.type) {
    case "click":
      return `click "${a.label ?? `#${a.element_id}`}"`;
    case "type":
      return `type "${a.text ?? ""}"`;
    case "select":
      return `select "${a.value ?? ""}"`;
    case "give_up":
      return `give up: ${a.reason ?? ""}`;
    default:
      return a.type;
  }
}

function Screenshot({ step }: { step: Step }) {
  if (/^(https?:|data:)/.test(step.screenshot_url)) {
    return <img src={step.screenshot_url} alt={`Step ${step.index}`} className="h-16 w-28 rounded object-cover" />;
  }
  return (
    <div className="flex h-16 w-28 shrink-0 items-center justify-center rounded bg-zinc-800 text-[10px] text-zinc-500">
      step {step.index}
    </div>
  );
}

export default function RunCard({ run }: { run: Run }) {
  const persona = personaById(run.persona_id);
  const stuckSteps = new Set(run.stuck_points.flatMap((s) => s.evidence_steps));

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
        <div key={sp.step_index} className="border-b border-zinc-800 bg-red-500/5 p-4 text-sm">
          <div className="text-xs font-medium uppercase tracking-wide text-red-300">
            Stuck at step {sp.step_index} · {sp.severity}
          </div>
          <p className="mt-1">{sp.reason}</p>
          <p className="mt-1 text-zinc-400">Fix: {sp.suggestion}</p>
        </div>
      ))}

      <ol className="divide-y divide-zinc-800">
        {run.steps.map((s) => (
          <li key={s.index} className={`flex gap-3 p-3 ${stuckSteps.has(s.index) ? "bg-red-500/5" : ""}`}>
            <Screenshot step={s} />
            <div className="min-w-0 text-sm">
              <div className="text-xs text-zinc-500">
                {s.index}. {new URL(s.url).pathname} · {actionText(s)}
                {s.flags.length > 0 && <span className="ml-2 text-amber-300">{s.flags.join(", ")}</span>}
              </div>
              <p className="mt-0.5 text-zinc-200">“{s.thought}”</p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}
