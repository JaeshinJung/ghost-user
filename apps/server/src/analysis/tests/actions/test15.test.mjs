import test from "node:test";
import assert from "node:assert/strict";
import { detectStuckPoints } from "../../stuck.ts";
import { fakeRun, persona } from "../helpers.mjs";

test("test15", () => {
  const run = fakeRun(7);
  for (const s of run.steps) {
    s.action.element_id = 0;
    if (s.index > 4) s.url += "next";
  }
  assert.deepEqual(detectStuckPoints(run, persona).map(p => p.evidence_steps),
    [[1, 2, 3], [5, 6, 7]]);
});
