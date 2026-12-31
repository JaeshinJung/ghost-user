import test from "node:test";
import { checkRun, fakeRun } from "../helpers.mjs";

test("test33", () => {
  const run = fakeRun(4, "success");
  run.steps.forEach(step => { step.progress = step.index / 4; });
  run.steps[3].action = { type: "done" };
  checkRun(run, [], { patience_steps: 4 });
});
