import test from "node:test";
import assert from "node:assert/strict";
import { fakeRun, types } from "../helpers.mjs";

test("test37", () => {
  assert.deepEqual(types(fakeRun(0, "error")), []);
});
