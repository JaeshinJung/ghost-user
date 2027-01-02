import type { LiveStatus } from "../api/runs";

const styles: Record<LiveStatus, string> = {
  queued: "bg-zinc-500/20 text-zinc-300",
  running: "bg-sky-500/15 text-sky-300",
  success: "bg-emerald-500/15 text-emerald-300",
  stuck: "bg-red-500/15 text-red-300",
  gave_up: "bg-amber-500/15 text-amber-300",
  blocked: "bg-purple-500/15 text-purple-300",
  timeout: "bg-zinc-500/20 text-zinc-300",
  error: "bg-zinc-500/20 text-zinc-300",
};

const labels: Record<LiveStatus, string> = {
  queued: "Queued",
  running: "Running",
  success: "Success",
  stuck: "Stuck",
  gave_up: "Gave up",
  blocked: "Blocked",
  timeout: "Timeout",
  error: "Error",
};

export default function StatusBadge({ status }: { status: LiveStatus }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-xs font-medium ${styles[status]}`}>
      {status === "running" && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />}
      {labels[status]}
    </span>
  );
}
