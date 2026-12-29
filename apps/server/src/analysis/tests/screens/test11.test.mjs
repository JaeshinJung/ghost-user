import test from "node:test";
import { checkRun, screenRun } from "../helpers.mjs";

test("test11", () => {
  const run = screenRun("AAAABBBB");
  checkRun(run, [["no_progress", [1, 2, 3, 4]], ["no_progress", [5, 6, 7, 8]]]);
});
