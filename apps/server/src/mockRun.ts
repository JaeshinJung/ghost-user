import { SCHEMA_VERSION } from "@ghost-user/shared";
import type { Action, Run, Step, StepFlag, Target } from "@ghost-user/shared";

const mockTarget: Target = {
    url: "https://ghost-shop.example/",
    goal: "Add one umbrella to the cart without signing up and reach the checkout page",
    success_hint: "URL contains /checkout",
    allowed_domains: ["ghost-shop.example"]
};

const REPORT_ID = "rep_mock";

function step(
  index: number,
  path: string,
  thought: string,
  action: Action,
  progress: number,
  pageChanged = true,
  flags: StepFlag[] = [],
): Step {
  return {
    index,
    url: `https://ghost-shop.example${path}`,
    screenshot_url: `runs/mock/step_${String(index).padStart(2, "0")}.jpg`,
    screen_hash: `hash_${path}_${pageChanged ? index : "same"}`,
    thought,
    action,
    result: { ok: true, page_changed: pageChanged, error: null },
    progress,
    flags,
  };
}

function run(partial: Omit<Run, "schema_version" | "report_id" | "target" | "started_at">): Run {
  return {
    schema_version: SCHEMA_VERSION,
    report_id: REPORT_ID,
    target: mockTarget,
    started_at: "2026-12-28T15:00:00Z",
    ...partial,
  };
}

const alex = run({
  run_id: "run_alex",
  persona_id: "alex",
  status: "success",
  duration_ms: 42100,
  steps: [
    step(1, "/", "Reject cookies, then search.", { type: "click", element_id: 2, label: "Reject" }, 0.1),
    step(2, "/search?q=umbrella", "Opening the first result.", { type: "click", element_id: 11, label: "Classic Umbrella" }, 0.3),
    step(3, "/product/12", "Bag icon is likely add to cart. Hovering shows a tooltip, clicking.", { type: "click", element_id: 16, label: "bag icon" }, 0.5),
    step(4, "/product/12", "Signup modal. There's a small 'continue as guest' link at the bottom.", { type: "click", element_id: 24, label: "continue as guest" }, 0.7),
    step(5, "/cart", "Cart has the umbrella. Proceeding.", { type: "click", element_id: 9, label: "Checkout" }, 0.9),
    step(6, "/checkout", "Reached checkout. Stopping before payment.", { type: "done" }, 1),
  ],
  stuck_points: [],
  summary: "Reached checkout in 6 steps. Found the guest link that other personas missed.",
  metrics: { steps: 6, llm_calls: 6, cost_usd: 0.07 },
});

const sunja = run({
  run_id: "run_sunja",
  persona_id: "sunja",
  status: "stuck",
  duration_ms: 84200,
  steps: [
    step(1, "/", "화면 아래에 뭔가 떠 있네요. 이걸 닫아야 할 것 같아요.", { type: "click", element_id: 3, label: "쿠키 설정" }, 0.05),
    step(2, "/", "설정 창이 또 나왔어요. 무슨 말인지 잘 모르겠어요.", { type: "click", element_id: 7, label: "저장" }, 0.05),
    step(3, "/", "창이 다시 떴어요. 아까랑 똑같은 것 같아요.", { type: "click", element_id: 3, label: "쿠키 설정" }, 0.05, false, ["no_visual_change"]),
    step(4, "/", "또 같은 창이에요. 어떻게 해야 할지 모르겠네요.", { type: "click", element_id: 3, label: "쿠키 설정" }, 0.05, false, ["no_visual_change", "repeated_action"]),
  ],
  stuck_points: [
    {
      step_index: 4,
      type: "repeated_action",
      reason: "The cookie banner came back after saving, and she clicked the same settings button three times.",
      evidence_steps: [1, 3, 4],
      severity: "high",
      suggestion: "Add a clear one-tap Reject or Close button and keep the banner closed after saving.",
    },
  ],
  summary: "Stuck on the cookie banner at step 4 and never reached the product list.",
  metrics: { steps: 4, llm_calls: 5, cost_usd: 0.06 },
});

export const mockRuns: Run[] = [alex, sunja];