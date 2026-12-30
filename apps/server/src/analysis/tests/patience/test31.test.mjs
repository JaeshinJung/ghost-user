import test from "node:test";
import { checkRun, fakeRun } from "../helpers.mjs";

test("test31", () => {
  checkRun(fakeRun(12, "gave_up"), [["patience_exhausted", [12]]]);
});
