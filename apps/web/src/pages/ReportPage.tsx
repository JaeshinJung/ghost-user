import type { Report } from "@ghost-user/shared";
import RunCard from "../components/RunCard";

interface Props {
  report: Report;
  onBack: () => void;
}

export default function ReportPage({ report, onBack }: Props) {
  const runs = report.runs ?? [];
  const succeeded = runs.filter((r) => r.status === "success").length;

  return (
    <div className="space-y-6">
      <button onClick={onBack} className="text-sm text-zinc-400 hover:text-zinc-100">
        ← New run
      </button>

      <section className="space-y-2">
        <div className="text-xs text-zinc-500">{report.target.url}</div>
        <h1 className="text-2xl font-semibold">{report.target.goal}</h1>
        <p className="text-zinc-300">{report.summary}</p>
        <div className="text-sm text-zinc-400">
          {succeeded} of {runs.length} personas reached the goal
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        {runs.map((run) => (
          <RunCard key={run.run_id} run={run} />
        ))}
      </div>
    </div>
  );
}
