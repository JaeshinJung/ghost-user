import test from "node:test";
import assert from "node:assert/strict";
import { fakeRun, types } from "../helpers.mjs";

test("test44", () => {
  const run = fakeRun(1);
  run.steps[0].flags = ["off_domain"];
  assert.deepEqual(types(run), ["blocked"]);
  run.steps[0].flags = ["would_submit"];
  assert.deepEqual(types(run), []);
});
