import test from "node:test";
import { checkRun, fakeRun } from "../helpers.mjs";

test("test30", () => {
  const { steps } = fakeRun(5);
  checkRun({ steps }, [["patience_exhausted", [5]]], { patience_steps: 5 });
  checkRun({ steps }, [], { patience_steps: 12 });
});
