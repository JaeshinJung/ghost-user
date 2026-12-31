import test from "node:test";
import { actionRun, checkRun } from "../helpers.mjs";

test("test51", () => {
  const run = actionRun([1, 2, 1, 2, 1, 2].map(element_id => ({ type: "click", element_id })));
  checkRun({ steps: run.steps.slice(0, 3) }, []);
  checkRun({ steps: run.steps.slice(0, 4) }, [["repeated_action", [1, 2, 3, 4]]]);
  checkRun(run, [["repeated_action", [1, 2, 3, 4]]]);
});
