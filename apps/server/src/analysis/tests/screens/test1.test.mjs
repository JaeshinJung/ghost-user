import test from "node:test";
import assert from "node:assert/strict";
import { detectStuckPoints } from "../../stuck.ts";
import { fakeRun, persona } from "../helpers.mjs";

test("test1", () => {
  const run = fakeRun(7);
  for (const s of run.steps) s.screen_hash = "same";
  run.stuck_points = detectStuckPoints(run, persona);
  assert.deepEqual(run.stuck_points.map(p => [p.type, p.step_index, p.evidence_steps]), [
    ["no_progress", 4, [1, 2, 3, 4]],
  ]);
});
