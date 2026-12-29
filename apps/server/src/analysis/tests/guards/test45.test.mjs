import test from "node:test";
import { checkRun, fakeRun } from "../helpers.mjs";

test("test45", () => {
  const { steps } = fakeRun(2);
  steps[1].flags = ["off_domain"];
  checkRun({ steps }, [["blocked", [2]]]);
});
