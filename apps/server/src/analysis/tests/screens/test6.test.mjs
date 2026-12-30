import test from "node:test";
import { checkRun, screenRun } from "../helpers.mjs";

test("test6", () => {
  const run = screenRun("AAAA", [0, .1, .2, .3]);
  checkRun(run, [["no_visual_change", [1, 2, 3, 4]]]);
});
