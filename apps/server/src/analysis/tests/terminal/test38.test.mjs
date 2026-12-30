import test from "node:test";
import { checkRun, screenRun } from "../helpers.mjs";

test("test38", () => {
  const run = screenRun("AAAA");
  run.status = "error";
  for (const step of run.steps) step.action = { type: "click", element_id: 0 };
  checkRun(run, [["repeated_action", [1, 2, 3]], ["engine_error", [4]]]);
});
