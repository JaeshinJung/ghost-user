import test from "node:test";
import { checkRun, screenRun } from "../helpers.mjs";

test("test40", () => {
  const run = screenRun("AAAA");
  run.status = "timeout";
  for (const step of run.steps) step.action = { type: "click", element_id: 0 };
  checkRun(run, [["repeated_action", [1, 2, 3]], ["timeout", [4]]]);
});
