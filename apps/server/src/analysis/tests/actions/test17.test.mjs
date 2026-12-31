import test from "node:test";
import { actionRun, checkRun } from "../helpers.mjs";

test("test17", () => {
  const click = { type: "click", element_id: 0 };
  const actions = [click, click];
  checkRun(actionRun(actions), []);
});
