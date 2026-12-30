import test from "node:test";
import { checkRun, screenRun } from "../helpers.mjs";

test("test49", () => {
  for (const progress of [[.30, .31, .29, .30, .31], [.3, .32, .33, .34, .35]]) {
    checkRun(screenRun("AAAAA", progress), [
      ["no_visual_change", [1, 2, 3, 4]],
      ["no_progress", [1, 2, 3, 4, 5]],
    ]);
  }
});
