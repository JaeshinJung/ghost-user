import test from "node:test";
import { checkRun, screenRun } from "../helpers.mjs";

test("test11", () => {
  const run = screenRun("AAAAABBBBB");
  checkRun(run, [
    ["no_visual_change", [1, 2, 3, 4]],
    ["no_progress", [1, 2, 3, 4, 5]],
    ["no_visual_change", [6, 7, 8, 9]],
    ["no_progress", [6, 7, 8, 9, 10]],
  ]);
});
