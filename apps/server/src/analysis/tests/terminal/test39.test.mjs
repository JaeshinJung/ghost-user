import test from "node:test";
import { checkRun, fakeRun } from "../helpers.mjs";

test("test39", () => {
  checkRun(fakeRun(0, "error"), []);
});
