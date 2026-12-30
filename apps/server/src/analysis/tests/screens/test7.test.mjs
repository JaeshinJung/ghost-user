import test from "node:test";
import { checkRun, screenRun } from "../helpers.mjs";

test("test7", () => {
  const run = screenRun("AAAAA", [.6, .4, .3, .2, .1]);
  checkRun(run, [["no_visual_change", [1, 2, 3, 4]], ["no_progress", [1, 2, 3, 4, 5]]]);
});
