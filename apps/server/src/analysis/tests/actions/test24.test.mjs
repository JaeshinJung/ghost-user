import test from "node:test";
import { actionRun, checkRun } from "../helpers.mjs";

test("test24", () => {
  const click = { type: "click", element_id: 0 };
  const actions = [click, click, { type: "scroll" }, click];
  checkRun(actionRun(actions), []);
});
