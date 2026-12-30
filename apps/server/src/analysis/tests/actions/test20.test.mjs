import test from "node:test";
import { actionRun, checkRun } from "../helpers.mjs";

test("test20", () => {
  const actions = Array(3).fill({ type: "click", label: " " });
  checkRun(actionRun(actions), []);
});
