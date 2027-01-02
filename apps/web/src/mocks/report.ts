import { SCHEMA_VERSION } from "@ghost-user/shared";
import type { Action, Report, Run, Step, StepFlag, Target } from "@ghost-user/shared";

export const mockTarget: Target = {
  url: "https://ghost-shop.example/",
  goal: "Add one umbrella to the cart without signing up and reach the checkout page",
  success_hint: "URL contains /checkout",
  allowed_domains: ["ghost-shop.example"],
};

const REPORT_ID = "rep_mock";

// English lines for the Korean-speaking personas, as the engine will send in thought_en.
const english: Record<string, string> = {
  "화면 아래에 뭔가 떠 있네요. 이걸 닫아야 할 것 같아요.": "Something popped up at the bottom. I think I need to close it.",
  "설정 창이 또 나왔어요. 무슨 말인지 잘 모르겠어요.": "A settings window came up. I don't really understand what it says.",
  "창이 다시 떴어요. 아까랑 똑같은 것 같아요.": "The window came back. It looks the same as before.",
  "또 같은 창이에요. 어떻게 해야 할지 모르겠네요.": "The same window again. I don't know what to do.",
  "쿠키 거부. 바로 우산 검색.": "Reject cookies. Search for the umbrella right away.",
  "첫 번째 우산.": "First umbrella.",
  "담기 버튼 어디 있지. 스크롤.": "Where's the add button? Scrolling.",
  "또 회원가입 창. 닫기.": "Signup popup again. Closing it.",
  "담기 누름. 또 가입하래.": "Pressed add. It wants me to sign up again.",
  "가입 없이 못 사는 듯. 그만.": "Looks like I can't buy without an account. I'm done.",
};

function step(
  index: number,
  path: string,
  thought: string,
  action: Action,
  progress: number,
  pageChanged = true,
  flags: StepFlag[] = [],
): Step & { thought_en?: string } {
  return {
    index,
    url: `https://ghost-shop.example${path}`,
    screenshot_url: `runs/mock/step_${String(index).padStart(2, "0")}.jpg`,
    screen_hash: `hash_${path}_${pageChanged ? index : "same"}`,
    thought,
    thought_en: english[thought],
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

const minsu = run({
  run_id: "run_minsu",
  persona_id: "minsu",
  status: "gave_up",
  duration_ms: 61500,
  steps: [
    step(1, "/", "쿠키 거부. 바로 우산 검색.", { type: "click", element_id: 2, label: "거부" }, 0.1),
    step(2, "/search?q=umbrella", "첫 번째 우산.", { type: "click", element_id: 11, label: "Classic Umbrella" }, 0.3),
    step(3, "/product/12", "담기 버튼 어디 있지. 스크롤.", { type: "scroll" }, 0.3),
    step(4, "/product/12", "또 회원가입 창. 닫기.", { type: "click", element_id: 21, label: "닫기" }, 0.35),
    step(5, "/product/12", "담기 누름. 또 가입하래.", { type: "click", element_id: 18, label: "Add to cart" }, 0.4, true, ["dialog_dismissed"]),
    step(6, "/product/12", "가입 없이 못 사는 듯. 그만.", { type: "give_up", reason: "Signup popup on every add to cart" }, 0.4),
  ],
  stuck_points: [
    {
      step_index: 6,
      type: "self_gave_up",
      reason: "A signup popup opened on every Add to cart, so he assumed guest checkout wasn't allowed.",
      evidence_steps: [4, 5, 6],
      severity: "high",
      suggestion: "Show a Continue as guest option in the popup, or open it only at checkout.",
    },
  ],
  summary: "Gave up at step 6 because the signup popup blocked Add to cart.",
  metrics: { steps: 6, llm_calls: 6, cost_usd: 0.07 },
});

const priya = run({
  run_id: "run_priya",
  persona_id: "priya",
  status: "stuck",
  duration_ms: 97800,
  steps: [
    step(1, "/", "I'll reject the cookies first.", { type: "click", element_id: 2, label: "Reject" }, 0.1),
    step(2, "/", "I'll search for an umbrella.", { type: "type", element_id: 5, text: "umbrella" }, 0.2),
    step(3, "/search?q=umbrella", "This one looks fine.", { type: "click", element_id: 11, label: "Classic Umbrella" }, 0.3),
    step(4, "/product/12", "I see a bag icon but no text. I'm not sure it adds to the cart.", { type: "click", element_id: 16, label: "bag icon" }, 0.35, false),
    step(5, "/product/12", "Nothing happened. Maybe the heart icon?", { type: "click", element_id: 17, label: "heart icon" }, 0.35, false, ["no_visual_change"]),
    step(6, "/product/12", "Still the same page. I can't tell which icon adds it.", { type: "click", element_id: 16, label: "bag icon" }, 0.35, false, ["no_visual_change", "repeated_action"]),
  ],
  stuck_points: [
    {
      step_index: 6,
      type: "no_visual_change",
      reason: "Add to cart is an icon with no label, and clicking it gave no visible feedback.",
      evidence_steps: [4, 5, 6],
      severity: "medium",
      suggestion: "Label the button Add to cart and show a confirmation after adding.",
    },
  ],
  summary: "Stuck on the product page at step 6 because the cart icon gave no feedback.",
  metrics: { steps: 6, llm_calls: 7, cost_usd: 0.08 },
});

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

export const mockRuns: Run[] = [sunja, minsu, priya, alex];

export const mockReport: Report = {
  schema_version: SCHEMA_VERSION,
  report_id: REPORT_ID,
  target: mockTarget,
  created_at: "2026-12-28T15:00:00Z",
  run_ids: mockRuns.map((r) => r.run_id),
  runs: mockRuns,
  summary:
    "1 of 4 personas reached checkout. The cookie banner, the signup popup on Add to cart and the unlabeled cart icon each stopped a different persona.",
};
