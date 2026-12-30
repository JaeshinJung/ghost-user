import test from "node:test";
import assert from "node:assert/strict";
import { fakeRun, types } from "../helpers.mjs";

test("test3", () => {
  const run = fakeRun(6);
  for (const s of run.steps) {
    s.screen_hash = "same";
    s.progress = s.index >= 4 ? 0.5 : 0;
  }
  assert.deepEqual(types(run), ["no_visual_change"]);
});
