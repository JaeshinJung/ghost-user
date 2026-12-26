import test from "node:test";
import assert from "node:assert/strict";
import { detectStuckPoints } from "./stuck.ts";

const persona = { patience_steps: 12 };
function fakeRun(count, status = "stuck") {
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
const types = run => detectStuckPoints(run, persona).map(p => p.type);

test("unchanged hashes and flat progress produce one finding with evidence", () => {
  const run = fakeRun(7);
  for (const s of run.steps) s.screen_hash = "same";
  run.stuck_points = detectStuckPoints(run, persona);
  assert.deepEqual(run.stuck_points.map(p => [p.type, p.step_index, p.evidence_steps]), [
    ["no_progress", 4, [1, 2, 3, 4]],
  ]);
});

test("flat progress alone and missing hashes are insufficient", () => {
  const run = fakeRun(6, "success");
  assert.deepEqual(types(run), []);
  for (const s of run.steps) s.screen_hash = "";
  assert.deepEqual(types(run), []);
});

test("progress gains reset stagnation even on an unchanged screen", () => {
  const run = fakeRun(6);
  for (const s of run.steps) {
    s.screen_hash = "same";
    s.progress = s.index >= 4 ? 0.5 : 0;
  }
  assert.deepEqual(types(run), ["no_visual_change"]);
});

test("three repeated clicks per streak, scoped to URL", () => {
  const run = fakeRun(7);
  for (const s of run.steps) {
    s.action.element_id = 0;
    if (s.index > 4) s.url += "next";
  }
  assert.deepEqual(detectStuckPoints(run, persona).map(p => p.evidence_steps),
    [[1, 2, 3], [5, 6, 7]]);
});

test("different input values and ordinary scrolls are not repeated clicks", () => {
  const run = fakeRun(6);
  for (const s of run.steps) s.action = s.index < 4
    ? { type: "type", element_id: 1, text: String(s.index) } : { type: "scroll" };
  assert.deepEqual(types(run), []);
});

test("patience counts all steps, including progress, before terminal status", () => {
  const { steps } = fakeRun(12);
  for (const s of steps) s.progress = s.index / 20;
  assert.deepEqual(types({ steps: steps.slice(0, 11) }), []);
  assert.deepEqual(types({ steps }), ["patience_exhausted"]);
  assert.deepEqual(types({ steps, status: "gave_up" }), ["patience_exhausted"]);
  assert.deepEqual(types({ steps, status: "success" }), []);
  steps.at(-1).action = { type: "give_up" };
  assert.deepEqual(types({ steps, status: "gave_up" }), ["self_gave_up"]);
});

for (const [status, expected] of [["error", "engine_error"], ["blocked", "blocked"], ["timeout", "timeout"]]) {
  test(status + " takes priority over the patience limit", () => {
    assert.deepEqual(types(fakeRun(12, status)), [expected]);
  });
}

test("guard stops distinguish off-domain navigation from simulated submission", () => {
  const run = fakeRun(1);
  run.steps[0].flags = ["off_domain"];
  assert.deepEqual(types(run), ["blocked"]);
  run.steps[0].flags = ["would_submit"];
  assert.deepEqual(types(run), []);
});

test("empty logs do not create fictional evidence", () => {
  assert.deepEqual(types(fakeRun(0, "error")), []);
});

test("two unchanged transitions are below threshold; the third triggers", () => {
  const { steps } = fakeRun(4);
  for (const step of steps) step.screen_hash = "same";
  assert.deepEqual(types({ steps: steps.slice(0, 3) }), []);
  assert.deepEqual(types({ steps }), ["no_progress"]);
});

test("explicit no-change flags work without a baseline hash", () => {
  const run = fakeRun(3);
  for (const s of run.steps) {
    s.flags = ["no_visual_change"];
    s.screen_hash = "";
  }
  assert.deepEqual(types(run), ["no_visual_change"]);
});
