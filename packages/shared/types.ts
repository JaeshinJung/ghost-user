// Result JSON contract for engine, analysis and frontend.
// Changes need PM approval and a schema_version bump.

export const SCHEMA_VERSION = "1.0" as const;

export type RunStatus =
  | "success" // reached the goal
  | "stuck" // stuck rule fired
  | "gave_up" // persona gave up (patience or give_up action)
  | "blocked" // login wall, CAPTCHA, bot block, domain outside allowlist
  | "timeout"
  | "error"; // our side failed

export type ActionType =
  | "click"
  | "type"
  | "select"
  | "scroll"
  | "back"
  | "wait"
  | "done"
  | "give_up";

export type StepFlag =
  | "no_visual_change"
  | "repeated_action"
  | "would_submit" // guard stopped a pay/buy/signup/delete/submit action
  | "off_domain"
  | "dialog_dismissed"
  | "download_blocked";

export type StuckType =
  | "no_visual_change"
  | "repeated_action"
  | "no_progress"
  | "patience_exhausted"
  | "self_gave_up"
  | "blocked"
  | "timeout"
  | "engine_error";

export type Severity = "low" | "medium" | "high";

export interface Target {
  url: string;
  goal: string;
  success_hint?: string;
  allowed_domains: string[];
}

export interface Action {
  type: ActionType;
  element_id?: number; // number from the element list, never coordinates
  label?: string;
  text?: string; // for "type"
  value?: string; // for "select"
  reason?: string; // for "give_up"
}

export interface ActionResult {
  ok: boolean;
  page_changed: boolean;
  error: string | null;
}

export interface Step {
  index: number;
  url: string;
  screenshot_url: string;
  screen_hash: string; // hash of the screenshot after the action; same hash = no visual change
  thought: string; // in the persona's own language
  thought_en?: string; // English translation, filled when the persona does not think in English
  action: Action;
  result: ActionResult;
  progress: number; // 0..1, LLM's own estimate. Noisy: only trust it together with screen_hash
  flags: StepFlag[];
}

export interface StuckPoint {
  step_index: number; // step where the stuck rule fired
  type: StuckType;
  reason: string;
  evidence_steps: number[];
  severity: Severity;
  suggestion: string;
}

export interface RunMetrics {
  steps: number;
  llm_calls: number;
  cost_usd: number;
}

// One persona, one goal, one attempt.
// steps: filled by engine. stuck_points + summary: filled by analysis.
export interface Run {
  schema_version: string;
  run_id: string;
  report_id: string;
  target: Target;
  persona_id: string;
  status: RunStatus;
  started_at: string; // ISO 8601
  duration_ms: number;
  steps: Step[];
  stuck_points: StuckPoint[];
  summary: string;
  metrics: RunMetrics;
}

// Several runs on the same URL + goal. The dashboard shows one Report.
export interface Report {
  schema_version: string;
  report_id: string;
  target: Target;
  created_at: string;
  run_ids: string[];
  runs?: Run[];
  summary?: string;
}

export type Device = "mobile" | "desktop";

export interface Persona {
  id: string;
  name: string;
  age: number;
  tech_skill: 1 | 2 | 3 | 4 | 5;
  device: Device;
  language: string; // BCP 47 tag, e.g. "ko", "en"
  traits: string[];
  // Total steps this persona takes before giving up (status "gave_up",
  // stuck type "patience_exhausted"). Counts every step, not only ones without
  // progress. Keep it under the 25-step run cap so it can fire before timeout.
  patience_steps: number;
  // Scroll actions allowed on one URL. Resets when the URL changes.
  max_scrolls_per_page: number;
  reads_fine_print: boolean;
  voice: string; // how the persona writes its step "thought"
}
