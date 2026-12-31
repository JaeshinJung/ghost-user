import test from "node:test";
import { checkRun, fakeRun } from "../helpers.mjs";

test("test32", () => {
  const run = fakeRun(2, "gave_up");
  run.steps[1].action = { type: "give_up", reason: "I cannot find the cart." };
  checkRun(run, [["self_gave_up", [2]]]);
});
