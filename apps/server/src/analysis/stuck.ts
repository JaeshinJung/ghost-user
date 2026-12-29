import type { Persona, Run, Step, StuckPoint, StuckType } from "../../../../packages/shared/types.js";

// Initial thresholds for Ghost Shop calibration (#9).
const unchangedActions = 3;
const repeatedActions = 3;
const stagnantActions = unchangedActions;

const messages: Record<StuckType, [StuckPoint["severity"], string, string]> = {
  no_visual_change: ["medium", "The screen stayed the same after several consecutive actions.", "Check whether the interface gives visible feedback after each action."],
  repeated_action: ["medium", "The persona repeated the same action on the same target.", "Check whether the action works and the next step is clear."],
  no_progress: ["high", "The screen stayed the same and the persona made no progress toward the goal.", "Check whether the interface shows how to proceed."],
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
  function record(type: StuckType, i: number, count = 1) {
    const [severity, reason, suggestion] = messages[type];
    points.push({
      type, severity, reason, suggestion,
      step_index: steps[i].index,
      evidence_steps: steps.slice(i + 1 - count, i + 1).map(s => s.index),
    });
  }

  let unchanged = 0, repeats = 0, stagnant = 0;
  let previousKey: string | null = null;
  for (const [i, step] of steps.entries()) {
    const last = i === steps.length - 1;
    if (last && (status === "error" || status === "timeout" || status === "blocked")) {
      record(status === "error" ? "engine_error" : status, i);
      break;
    }
    if (step.flags.includes("off_domain")) {
      record("blocked", i);
      break;
    }
    if (step.action.type === "done" || step.flags.includes("would_submit")) break;
    if (step.action.type === "give_up") {
      record("self_gave_up", i);
      break;
    }
    if ((status === undefined || status === "gave_up") && i + 1 >= persona.patience_steps) {
      record("patience_exhausted", i);
      break;
    }

    const prev = steps[i - 1];
    const sameScreen = prev && prev.url === step.url && !!step.screen_hash
      && prev.screen_hash === step.screen_hash;
    unchanged = sameScreen || step.flags.includes("no_visual_change") ? unchanged + 1 : 0;
    stagnant = sameScreen && step.progress <= prev.progress ? stagnant + 1 : 0;
    const key = actionKey(step);
    repeats = key !== null && key === previousKey ? repeats + 1 : 1;
    previousKey = key;

    // Emit each signal once per streak. Include the baseline for hash comparisons.
    if (repeats === repeatedActions) record("repeated_action", i, repeats);
    if (stagnant === stagnantActions) {
      record("no_progress", i, stagnant + 1);
    } else if (unchanged === unchangedActions) {
      record("no_visual_change", i, Math.min(i + 1, unchanged + 1));
    }
  }
  return points;
}
