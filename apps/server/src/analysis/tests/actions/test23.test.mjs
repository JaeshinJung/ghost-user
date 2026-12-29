import test from "node:test";
import { actionRun, checkRun } from "../helpers.mjs";

test("test23", () => {
  const actions = Array(3).fill({ type: "wait" });
  checkRun(actionRun(actions), []);
});
