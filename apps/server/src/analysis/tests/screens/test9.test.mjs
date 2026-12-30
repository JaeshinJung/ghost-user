import test from "node:test";
import { checkRun, screenRun } from "../helpers.mjs";

test("test9", () => {
  const run = screenRun("AAABBB");
  checkRun(run, []);
});
