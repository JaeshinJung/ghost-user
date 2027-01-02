import { useState } from "react";
import type { Run } from "@ghost-user/shared";
import Screenshot from "./Screenshot";
import { actionText } from "./actionText";
import Thought from "./Thought";

// Thumbnails across the top, the chosen step large underneath. Stuck evidence is marked red.
export default function Timeline({ run }: { run: Pick<Run, "steps" | "stuck_points"> }) {
  const stuckSteps = new Set(run.stuck_points.flatMap((s) => s.evidence_steps));
  const firstStuck = run.stuck_points[0]?.step_index;
  const [selected, setSelected] = useState<number | undefined>(firstStuck);
  const step = run.steps.find((s) => s.index === selected) ?? run.steps.at(-1);
  if (!step) return <p className="p-4 text-sm text-zinc-500">No steps yet.</p>;

  return (
    <div className="space-y-3 p-4">
      <ol className="flex gap-2 overflow-x-auto pb-1">
        {run.steps.map((s) => (
          <li key={s.index}>
            <button
              onClick={() => setSelected(s.index)}
              aria-pressed={s.index === step.index}
              className={`block rounded border-2 ${
                s.index === step.index ? "border-zinc-100" : stuckSteps.has(s.index) ? "border-red-500/70" : "border-transparent"
              }`}
            >
              <Screenshot step={s} className="h-14 w-24 rounded-sm" />
              <span className="block py-0.5 text-center text-[10px] text-zinc-400">{s.index}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="grid gap-3 sm:grid-cols-[1fr_1fr]">
        <Screenshot step={step} className="aspect-video w-full rounded" />
        <div className="space-y-1.5 text-sm">
          <div className="text-xs text-zinc-500">
            Step {step.index} · {new URL(step.url).pathname + new URL(step.url).hash}
          </div>
          <Thought step={step} className="text-zinc-100" />
          <p className="text-zinc-400">→ {actionText(step)}</p>
          {step.flags.length > 0 && <p className="text-xs text-amber-300">{step.flags.join(", ")}</p>}
          {stuckSteps.has(step.index) && <p className="text-xs text-red-300">Part of a stuck point</p>}
        </div>
      </div>
    </div>
  );
}
