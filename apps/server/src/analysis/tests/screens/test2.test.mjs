import test from "node:test";
import assert from "node:assert/strict";
import { fakeRun, types } from "../helpers.mjs";

test("test2", () => {
  const run = fakeRun(6, "success");
  assert.deepEqual(types(run), []);
  for (const s of run.steps) s.screen_hash = "";
  assert.deepEqual(types(run), []);
});
