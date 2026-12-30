import test from "node:test";
import { actionRun, checkRun } from "../helpers.mjs";

test("test18", () => {
  const click = { type: "click", element_id: 0 };
  const actions = Array(6).fill(click);
  checkRun(actionRun(actions), [["repeated_action", [1, 2, 3]]]);
});
