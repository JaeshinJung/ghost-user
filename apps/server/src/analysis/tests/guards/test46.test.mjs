import test from "node:test";
import { checkRun, fakeRun } from "../helpers.mjs";

test("test46", () => {
  const { steps } = fakeRun(3);
  steps[2].flags = ["would_submit"];
  checkRun({ steps }, [], { patience_steps: 3 });
});
