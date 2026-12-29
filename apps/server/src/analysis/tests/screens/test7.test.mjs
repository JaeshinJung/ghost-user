import test from "node:test";
import { checkRun, screenRun } from "../helpers.mjs";

test("test7", () => {
  const run = screenRun("AAAA", [.6, .4, .3, .2]);
  checkRun(run, [["no_progress", [1, 2, 3, 4]]]);
});
