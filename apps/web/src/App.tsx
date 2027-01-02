import { useCallback, useState } from "react";
import type { Report, Target } from "@ghost-user/shared";
import InputPage from "./pages/InputPage";
import ProgressPage from "./pages/ProgressPage";
import ReportPage from "./pages/ReportPage";
import { runsClient } from "./api/runs";

type View =
  | { name: "input" }
  | { name: "progress"; target: Target; personaIds: string[] }
  | { name: "report"; report: Report };

export default function App() {
  const [view, setView] = useState<View>({ name: "input" });
  const reset = useCallback(() => setView({ name: "input" }), []);
  const showReport = useCallback((report: Report) => setView({ name: "report", report }), []);

  return (
    <div className="min-h-screen">
      <header className="border-b border-zinc-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <button onClick={reset} className="text-lg font-semibold tracking-tight">
            Ghost User
          </button>
          {runsClient.mode === "mock" ? (
            <span className="rounded bg-amber-500/15 px-2 py-0.5 text-xs text-amber-300">mock data</span>
          ) : (
            <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-xs text-emerald-300">live API</span>
          )}
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8">
        {view.name === "input" && (
          <InputPage onSubmit={(target, personaIds) => setView({ name: "progress", target, personaIds })} />
        )}
        {view.name === "progress" && (
          <ProgressPage
            client={runsClient}
            target={view.target}
            personaIds={view.personaIds}
            onDone={showReport}
            onBack={reset}
          />
        )}
        {view.name === "report" && <ReportPage report={view.report} onBack={reset} />}
      </main>
    </div>
  );
}
