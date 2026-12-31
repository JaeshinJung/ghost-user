import test from "node:test";
import assert from "node:assert/strict";
import { fakeRun, types } from "../helpers.mjs";

test("test16", () => {
  const run = fakeRun(6);
  for (const s of run.steps) s.action = s.index < 4
    ? { type: "type", element_id: 1, text: String(s.index) } : { type: "scroll" };
  assert.deepEqual(types(run), []);
});
