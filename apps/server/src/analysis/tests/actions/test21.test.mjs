import test from "node:test";
import { actionRun, checkRun } from "../helpers.mjs";

test("test21", () => {
  const actions = Array(3).fill({ type: "click" });
  checkRun(actionRun(actions), []);
});
