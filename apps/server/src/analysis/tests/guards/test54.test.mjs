import test from "node:test";
import { checkRun, fakeRun } from "../helpers.mjs";

test("test54", () => {
  const run = fakeRun(2, "timeout");
  run.steps[0].flags = ["would_submit"];
  checkRun(run, [["timeout", [2]]]);
});
