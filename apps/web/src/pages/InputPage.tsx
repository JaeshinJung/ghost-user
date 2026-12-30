import { useState } from "react";
import type { FormEvent } from "react";
import type { Target } from "@ghost-user/shared";
import { mockPersonas } from "../mocks/personas";
import { mockTarget } from "../mocks/report";

interface Props {
  onSubmit: (target: Target, personaIds: string[]) => void;
}

export default function InputPage({ onSubmit }: Props) {
  const [url, setUrl] = useState(mockTarget.url);
  const [goal, setGoal] = useState(mockTarget.goal);
  const [successHint, setSuccessHint] = useState(mockTarget.success_hint ?? "");
  const [selected, setSelected] = useState<string[]>(mockPersonas.map((p) => p.id));

  const toggle = (id: string) =>
    setSelected((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  const urlValid = /^https?:\/\/\S+$/.test(url);
  const canRun = urlValid && goal.trim().length > 0 && selected.length > 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canRun) return;
    const host = new URL(url).hostname;
    onSubmit(
      { url, goal: goal.trim(), success_hint: successHint.trim() || undefined, allowed_domains: [host] },
      selected,
    );
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Send ghost users to a site</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Each persona tries the goal in a real browser. You get back where and why they got stuck.
        </p>
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium">Site URL</span>
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://"
          className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm outline-none focus:border-zinc-400"
        />
        {!urlValid && url.length > 0 && <span className="text-xs text-red-400">Enter a full http(s) URL.</span>}
      </label>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium">Goal</span>
        <textarea
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          rows={2}
          className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm outline-none focus:border-zinc-400"
        />
      </label>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium">
          Success hint <span className="font-normal text-zinc-500">(optional)</span>
        </span>
        <input
          value={successHint}
          onChange={(e) => setSuccessHint(e.target.value)}
          placeholder="URL contains /checkout"
          className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm outline-none focus:border-zinc-400"
        />
      </label>

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">Personas</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {mockPersonas.map((p) => {
            const on = selected.includes(p.id);
            return (
              <button
                type="button"
                key={p.id}
                onClick={() => toggle(p.id)}
                aria-pressed={on}
                className={`rounded-md border p-3 text-left transition ${
                  on ? "border-zinc-300 bg-zinc-800" : "border-zinc-800 bg-zinc-900 opacity-60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{p.name}</span>
                  <span className="text-xs text-zinc-400">
                    {p.age} · {p.device} · {p.language}
                  </span>
                </div>
                <div className="mt-1 text-xs text-zinc-400">
                  Skill {p.tech_skill}/5 · patience {p.patience_steps} steps
                </div>
              </button>
            );
          })}
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={!canRun}
        className="w-full rounded-md bg-zinc-100 py-2.5 text-sm font-semibold text-zinc-900 disabled:opacity-40"
      >
        Run {selected.length} persona{selected.length === 1 ? "" : "s"}
      </button>
    </form>
  );
}
