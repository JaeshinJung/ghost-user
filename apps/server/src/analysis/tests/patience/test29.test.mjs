import test from "node:test";
import assert from "node:assert/strict";
import { fakeRun, types } from "../helpers.mjs";

test("test29", () => {
  const { steps } = fakeRun(12);
  for (const s of steps) s.progress = s.index / 20;
  assert.deepEqual(types({ steps: steps.slice(0, 11) }), []);
  assert.deepEqual(types({ steps }), ["patience_exhausted"]);
  assert.deepEqual(types({ steps, status: "gave_up" }), ["patience_exhausted"]);
  assert.deepEqual(types({ steps, status: "success" }), []);
  steps.at(-1).action = { type: "give_up" };
  assert.deepEqual(types({ steps, status: "gave_up" }), ["self_gave_up"]);
});
