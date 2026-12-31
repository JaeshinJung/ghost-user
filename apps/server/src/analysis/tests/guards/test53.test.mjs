import test from "node:test";
import { checkRun, fakeRun } from "../helpers.mjs";

test("test53", () => {
  for (const flag of ["would_submit", "off_domain"]) {
    const run = fakeRun(6);
    for (const step of run.steps) step.action.element_id = 1;
    run.steps[2].flags = [flag];
    checkRun(run, [["repeated_action", [4, 5, 6]]]);
  }
});
