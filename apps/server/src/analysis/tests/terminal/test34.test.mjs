import test from "node:test";
import assert from "node:assert/strict";
import { fakeRun, types } from "../helpers.mjs";

test("test34", () => {
  assert.deepEqual(types(fakeRun(12, "error")), ["engine_error"]);
});
