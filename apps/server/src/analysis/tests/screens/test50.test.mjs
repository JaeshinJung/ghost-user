import test from "node:test";
import { checkRun, screenRun } from "../helpers.mjs";

test("test50", () => {
  for (const progress of [[.3, .32, .34, .35, .351], [.3, .36, .31, .30, .31]]) {
    checkRun(screenRun("AAAAA", progress), [["no_visual_change", [1, 2, 3, 4]]]);
  }
});
