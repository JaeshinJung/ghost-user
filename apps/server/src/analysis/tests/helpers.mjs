import assert from "node:assert/strict";
import { detectStuckPoints } from "../stuck.ts";

export const persona = { patience_steps: 12 };
export function fakeRun(count, status = "stuck") {
  const url = "https://shop.example/";
  const steps = Array.from({ length: count }, (_, i) => ({
    index: i + 1, url, screenshot_url: url + i, screen_hash: String(i),
    thought: "", action: { type: "click", element_id: i },
    result: { ok: true, page_changed: true, error: null }, progress: 0, flags: [],
  }));
  return {
    schema_version: "1.0", run_id: "r", report_id: "report",
    target: { url, goal: "Find umbrella", allowed_domains: ["shop.example"] },
    persona_id: "test", status, started_at: "2026-01-01T00:00:00Z",
    duration_ms: 1000, steps, stuck_points: [], summary: "",
    metrics: { steps: count, llm_calls: count, cost_usd: 0 },
  };
}
export const types = run => detectStuckPoints(run, persona).map(p => p.type);

const expectedDetails = {
  no_visual_change: ["medium", /screen stayed the same/i, /visible feedback/i],
  no_progress: ["high", /no progress/i, /how to proceed/i],
  repeated_action: ["medium", /repeated the same action/i, /action works/i],
  patience_exhausted: ["high", /step limit/i, /reduce the number of steps/i],
  self_gave_up: ["high", /chose to give up/i, /reason/i],
  blocked: ["high", /access restriction/i, /allowed domains/i],
  timeout: ["high", /time or step limit/i, /duration/i],
  engine_error: ["high", /engine error/i, /engine logs/i],
};

export function checkRun(run, expected, profile = persona) {
  const before = structuredClone(run);
  const points = detectStuckPoints(run, profile);
  assert.deepEqual(run, before, "Analysis must leave the input unchanged");
  assert.deepEqual(
    points.map(p => [p.type, p.step_index, p.evidence_steps]),
    expected.map(([type, evidence]) => [type, evidence.at(-1), evidence]),
  );
  for (const point of points) {
    const [severity, reason, suggestion] = expectedDetails[point.type];
    assert.equal(point.severity, severity);
    assert.match(point.reason, reason);
    assert.match(point.suggestion, suggestion);
  }
  return points;
}

export function screenRun(hashes, progress = []) {
  const run = fakeRun(hashes.length);
  run.steps.forEach((step, i) => {
    step.screen_hash = hashes[i];
    step.progress = progress[i] ?? 0;
    step.result.page_changed = i === 0 || hashes[i] !== hashes[i - 1];
  });
  return run;
}

export function actionRun(actions) {
  const run = fakeRun(actions.length);
  run.steps.forEach((step, i) => { step.action = { ...actions[i] }; });
  return run;
}
