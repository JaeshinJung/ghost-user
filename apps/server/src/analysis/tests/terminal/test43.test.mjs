import test from "node:test";
import { checkRun, fakeRun } from "../helpers.mjs";

test("test43", () => {
  checkRun(fakeRun(0, "blocked"), []);
});
