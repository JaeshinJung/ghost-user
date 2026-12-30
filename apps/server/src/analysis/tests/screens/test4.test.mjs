import test from "node:test";
import assert from "node:assert/strict";
import { fakeRun, types } from "../helpers.mjs";

test("test4", () => {
  const { steps } = fakeRun(4);
  for (const step of steps) step.screen_hash = "same";
  assert.deepEqual(types({ steps: steps.slice(0, 3) }), []);
  assert.deepEqual(types({ steps }), ["no_visual_change"]);
});
