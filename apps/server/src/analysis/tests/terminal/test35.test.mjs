import test from "node:test";
import assert from "node:assert/strict";
import { fakeRun, types } from "../helpers.mjs";

test("test35", () => {
  assert.deepEqual(types(fakeRun(12, "blocked")), ["blocked"]);
});
