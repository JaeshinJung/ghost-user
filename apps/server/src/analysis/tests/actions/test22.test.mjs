import test from "node:test";
import { actionRun, checkRun } from "../helpers.mjs";

test("test22", () => {
  const actions = Array(3).fill({ type: "back" });
  checkRun(actionRun(actions), [["repeated_action", [1, 2, 3]]]);
});
