import test from "node:test";
import { actionRun, checkRun } from "../helpers.mjs";

test("test19", () => {
  const actions = [" Buy", "Buy ", "Buy"].map(label => ({ type: "click", label }));
  checkRun(actionRun(actions), [["repeated_action", [1, 2, 3]]]);
});
