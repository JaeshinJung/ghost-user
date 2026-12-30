import test from "node:test";
import { checkRun, fakeRun } from "../helpers.mjs";

test("test47", () => {
  const run = fakeRun(2, "success");
  run.steps[0].flags = ["dialog_dismissed"];
  run.steps[1].flags = ["download_blocked"];
  checkRun(run, []);
});
