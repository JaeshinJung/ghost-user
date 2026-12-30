import test from "node:test";
import { actionRun, checkRun } from "../helpers.mjs";

test("test26", () => {
  const actions = Array(3).fill({ type: "select", element_id: 2, value: "red" });
  checkRun(actionRun(actions), [["repeated_action", [1, 2, 3]]]);
});
