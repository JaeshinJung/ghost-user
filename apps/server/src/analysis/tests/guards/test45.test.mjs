import test from "node:test";
import { checkRun, fakeRun } from "../helpers.mjs";

test("test45", () => {
  const { steps } = fakeRun(4);
  steps[0].flags = ["off_domain"];
  steps[3].flags = ["off_domain"];
  checkRun({ steps: steps.slice(0, 3) }, []);
  checkRun({ steps }, [["blocked", [1, 4]]]);
  checkRun({ steps, status: "blocked" }, [["blocked", [1, 4]]]);
});
