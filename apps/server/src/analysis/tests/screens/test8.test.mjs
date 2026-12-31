import test from "node:test";
import { checkRun, screenRun } from "../helpers.mjs";

test("test8", () => {
  const run = screenRun("ABCDE");
  checkRun(run, []);
});
