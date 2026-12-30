import type { Persona, Run, Step, StuckPoint, StuckType } from "../../../../packages/shared/types.js";

// Initial thresholds for Ghost Shop calibration (#9).
const unchangedActions = 3;
const repeatedActions = 3;
const progressWindow = 5;
const progressTolerance = 0.05;

const messages: Record<StuckType, [StuckPoint["severity"], string, string]> = {
  no_visual_change: ["medium", "The screen stayed the same after several consecutive actions.", "Check whether the interface gives visible feedback after each action."],
  repeated_action: ["medium", "The persona repeated the same action or alternated between two actions.", "Check whether the action works and the next step is clear."],
  no_progress: ["high", "The screen stayed the same and the persona made no progress beyond the allowed tolerance.", "Check whether the interface shows how to proceed."],
  patience_exhausted: ["high", "The persona reached its step limit.", "Look for ways to reduce the number of steps needed to reach the goal."],
  self_gave_up: ["high", "The persona chose to give up.", "Review the reason recorded in the final action."],
  blocked: ["high", "An access restriction stopped the run.", "Check the allowed domains and the site's access requirements."],
  timeout: ["high", "The run reached its time or step limit.", "Review the run duration and step count."],
  engine_error: ["high", "An engine error interrupted the run.", "Check the engine logs before retrying."],
};

function actionKey({ action: a, url }: Step) {
  if (a.type === "wait" || a.type === "scroll") return null;
  const target = a.element_id ?? (a.label?.trim() || null);
  if (target == null && a.type !== "back") return null;
  return JSON.stringify([url, a.type, target, a.text, a.value]);
}

// Steps are in execution order. A terminal status is authoritative when provided.
export function detectStuckPoints(
  run: Pick<Run, "steps"> & Partial<Pick<Run, "status">>,
  persona: Pick<Persona, "patience_steps">,
): StuckPoint[] {
  const { steps, status } = run;
  const points: StuckPoint[] = [];
  function record(type: StuckType, i: number, count = 1, evidence?: number[]) {
    const [severity, reason, suggestion] = messages[type];
    points.push({
      type, severity, reason, suggestion,
      step_index: steps[i].index,
      evidence_steps: evidence ?? steps.slice(i + 1 - count, i + 1).map(s => s.index),
    });
  }

  let firstExit: number | undefined;
  let unchanged = 0;
  let stableScreens = 0;
  let stalled = false;
  let alternating = false;
  let repeats = 0;
  const keys: (string | null)[] = [];

  for (const [i, step] of steps.entries()) {
    const last = i === steps.length - 1;
    const offDomain = step.flags.includes("off_domain");
    if (last && (status === "error" || status === "timeout")) {
      record(status === "error" ? "engine_error" : status, i);
      break;
    }
    if (offDomain && firstExit !== undefined) {
      record("blocked", i, 1, [firstExit, step.index]);
      break;
    }
    if (last && status === "blocked") {
      record("blocked", i);
      break;
    }
    if (step.action.type === "done") break;
    if (offDomain || step.flags.includes("would_submit")) {
      // The engine handles navigation and submission. Neither is a completed action.
      if (offDomain) firstExit = step.index;
      keys.length = 0;
      repeats = unchanged = stableScreens = 0;
      stalled = alternating = false;
      continue;
    }
    if (step.action.type === "give_up") {
      record("self_gave_up", i);
      break;
    }
    if ((status === undefined || status === "gave_up") && i + 1 >= persona.patience_steps) {
      record("patience_exhausted", i);
      break;
    }

    const prev = steps[i - 1];
    const sameScreen = stableScreens > 0 && prev.url === step.url
      && prev.screen_hash === step.screen_hash;
    stableScreens = sameScreen ? stableScreens + 1 : step.screen_hash ? 1 : 0;
    unchanged = sameScreen || step.flags.includes("no_visual_change") ? unchanged + 1 : 0;

    const key = actionKey(step);
    repeats = key !== null && key === keys.at(-1) ? repeats + 1 : 1;
    keys.push(key);
    const [a, b, c, d] = keys.slice(-4);
    const cycle = keys.length >= 4 && a !== null && b !== null && a !== b && a === c && b === d;
    if (repeats === repeatedActions) record("repeated_action", i, repeats);
    if (cycle && !alternating) record("repeated_action", i, 4);
    alternating = cycle;

    // Compare the peak gain to the first estimate, not each adjacent pair.
    let noProgress = false;
    if (stableScreens >= progressWindow) {
      const window = steps.slice(i + 1 - progressWindow, i + 1);
      const limit = window[0].progress + progressTolerance + Number.EPSILON;
      noProgress = window.every(s => s.progress <= limit);
    }
    if (noProgress && !stalled) record("no_progress", i, progressWindow);
    stalled = noProgress;
    if (unchanged === unchangedActions) {
      record("no_visual_change", i, Math.min(i + 1, unchanged + 1));
    }
  }
  return points;
}
