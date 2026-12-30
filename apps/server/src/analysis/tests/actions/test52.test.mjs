import test from "node:test";
import { actionRun, checkRun } from "../helpers.mjs";

test("test52", () => {
  for (const ids of [[1, 2, 1, 3], [1, null, 1, null]]) {
    const run = actionRun(ids.map(id => id === null ? { type: "wait" } : { type: "click", element_id: id }));
    checkRun(run, []);
  }
});
