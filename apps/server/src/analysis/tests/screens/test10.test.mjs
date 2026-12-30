import test from "node:test";
import { checkRun, screenRun } from "../helpers.mjs";

test("test10", () => {
  const run = screenRun(["A", "A", "", "A", "A", "A"]);
  checkRun(run, []);
});
