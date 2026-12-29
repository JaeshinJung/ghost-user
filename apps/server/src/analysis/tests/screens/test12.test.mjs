import test from "node:test";
import { checkRun, screenRun } from "../helpers.mjs";

test("test12", () => {
  const run = screenRun("AAAAAA", [0, .1, .2, .2, .2, .2]);
  checkRun(run, [["no_visual_change", [1, 2, 3, 4]], ["no_progress", [3, 4, 5, 6]]]);
});
