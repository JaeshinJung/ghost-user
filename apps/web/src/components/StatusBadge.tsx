import type { RunStatus } from "@ghost-user/shared";

const styles: Record<RunStatus, string> = {
  success: "bg-emerald-500/15 text-emerald-300",
  stuck: "bg-red-500/15 text-red-300",
  gave_up: "bg-amber-500/15 text-amber-300",
  blocked: "bg-purple-500/15 text-purple-300",
  timeout: "bg-zinc-500/20 text-zinc-300",
  error: "bg-zinc-500/20 text-zinc-300",
};

const labels: Record<RunStatus, string> = {
  success: "Success",
  stuck: "Stuck",
  gave_up: "Gave up",
  blocked: "Blocked",
  timeout: "Timeout",
  error: "Error",
};

export default function StatusBadge({ status }: { status: RunStatus }) {
  return <span className={`rounded px-2 py-0.5 text-xs font-medium ${styles[status]}`}>{labels[status]}</span>;
}
