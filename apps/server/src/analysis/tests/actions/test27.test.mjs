import test from "node:test";
import { actionRun, checkRun } from "../helpers.mjs";

test("test27", () => {
  const actions = ["red", "blue", "red"].map(value => ({ type: "select", element_id: 2, value }));
  checkRun(actionRun(actions), []);
});
