import test from "node:test";
import { actionRun, checkRun } from "../helpers.mjs";

test("test25", () => {
  const actions = Array(3).fill({ type: "type", element_id: 2, text: "rain" });
  checkRun(actionRun(actions), [["repeated_action", [1, 2, 3]]]);
});
