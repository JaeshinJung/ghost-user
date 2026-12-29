import test from "node:test";
import assert from "node:assert/strict";
import { fakeRun, types } from "../helpers.mjs";

test("test36", () => {
  assert.deepEqual(types(fakeRun(12, "timeout")), ["timeout"]);
});
