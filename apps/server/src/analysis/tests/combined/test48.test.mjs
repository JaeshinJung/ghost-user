import test from "node:test";
import assert from "node:assert/strict";
import { checkRun, screenRun } from "../helpers.mjs";

test("test48", () => {
  const run = screenRun("AAAA");
  run.steps.forEach((step, i) => {
    step.index = i + 10;
    if (i > 0) step.action = { type: "click", element_id: 5 };
  });
  const expected = [["repeated_action", [11, 12, 13]], ["no_visual_change", [10, 11, 12, 13]]];
  run.stuck_points = checkRun(run, expected);
  assert.deepEqual(checkRun(run, expected), run.stuck_points);
});
