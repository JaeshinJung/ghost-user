import test from "node:test";
import { actionRun, checkRun } from "../helpers.mjs";

test("test28", () => {
  const click = { type: "click", element_id: 0 };
  const actions = [click, click, { type: "type", element_id: 0, text: "x" }];
  checkRun(actionRun(actions), []);
});
