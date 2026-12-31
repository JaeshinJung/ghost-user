import test from "node:test";
import { checkRun, screenRun } from "../helpers.mjs";

test("test14", () => {
  const run = screenRun(["", "", ""]);
  for (const step of run.steps) step.flags = ["no_visual_change"];
  checkRun(run, [["no_visual_change", [1, 2, 3]]]);
});
