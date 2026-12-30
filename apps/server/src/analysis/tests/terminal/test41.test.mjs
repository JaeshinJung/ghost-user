import test from "node:test";
import { checkRun, fakeRun } from "../helpers.mjs";

test("test41", () => {
  checkRun(fakeRun(0, "timeout"), []);
});
