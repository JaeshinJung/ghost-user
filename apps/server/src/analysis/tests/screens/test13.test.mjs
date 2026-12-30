import test from "node:test";
import { checkRun, screenRun } from "../helpers.mjs";

test("test13", () => {
  const run = screenRun("AAAAAA");
  for (const step of run.steps.slice(3)) step.url += "cart";
  checkRun(run, []);
});
