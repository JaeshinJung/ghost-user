import { useState } from "react";
import type { Target } from "@ghost-user/shared";
import InputPage from "./pages/InputPage";
import ReportPage from "./pages/ReportPage";
import { mockReport } from "./mocks/report";

export default function App() {
  const [submitted, setSubmitted] = useState<{ target: Target; personaIds: string[] } | null>(null);

  return (
    <div className="min-h-screen">
      <header className="border-b border-zinc-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <button onClick={() => setSubmitted(null)} className="text-lg font-semibold tracking-tight">
            Ghost User
          </button>
          <span className="rounded bg-amber-500/15 px-2 py-0.5 text-xs text-amber-300">mock data</span>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8">
        {submitted ? (
          <ReportPage
            report={{
              ...mockReport,
              runs: mockReport.runs?.filter((r) => submitted.personaIds.includes(r.persona_id)),
            }}
            onBack={() => setSubmitted(null)}
          />
        ) : (
          <InputPage onSubmit={(target, personaIds) => setSubmitted({ target, personaIds })} />
        )}
      </main>
    </div>
  );
}
