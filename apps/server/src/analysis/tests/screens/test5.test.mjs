import test from "node:test";
import assert from "node:assert/strict";
import { fakeRun, types } from "../helpers.mjs";

test("test5", () => {
  const run = fakeRun(3);
  for (const s of run.steps) {
    s.flags = ["no_visual_change"];
    s.screen_hash = "";
  }
  assert.deepEqual(types(run), ["no_visual_change"]);
});
