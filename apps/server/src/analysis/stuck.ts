import type { Persona, Run, Step, StuckPoint, StuckType } from "../../../../packages/shared/types.js";

// Initial thresholds for Ghost Shop calibration (#9).
const unchangedActions = 3;
const repeatedActions = 3;
const stagnantActions = unchangedActions;

const messages: Record<StuckType, [StuckPoint["severity"], string, string]> = {
  no_visual_change: ["medium", "행동 후 화면이 연속으로 바뀌지 않았습니다.", "입력에 대한 시각적 피드백을 확인하세요."],
  repeated_action: ["medium", "같은 대상에 같은 행동을 반복했습니다.", "대상 요소가 작동하고 다음 단계가 보이는지 확인하세요."],
  no_progress: ["high", "화면이 그대로인 동안 목표 진척도도 오르지 않았습니다.", "다음 단계로 이동하는 경로를 확인하세요."],
  patience_exhausted: ["high", "페르소나의 전체 행동 한도에 도달했습니다.", "목표까지 필요한 단계를 줄일 수 있는지 확인하세요."],
  self_gave_up: ["high", "페르소나가 직접 포기를 선택했습니다.", "마지막 행동의 포기 사유를 확인하세요."],
  blocked: ["high", "접근 제한으로 실행이 중단됐습니다.", "허용 범위와 접근 조건을 확인하세요."],
  timeout: ["high", "실행 한도에 도달했습니다.", "실행 시간과 단계 수를 확인하세요."],
  engine_error: ["high", "엔진 오류로 실행을 마치지 못했습니다.", "엔진 로그를 확인한 뒤 다시 실행하세요."],
};

function actionKey({ action: a, url }: Step) {
  if (a.type === "wait" || a.type === "scroll") return null;
  const target = a.element_id ?? (a.label?.trim() || null);
  if (target == null && a.type !== "back") return null;
  return JSON.stringify([url, a.type, target, a.text, a.value]);
}

// Steps are in execution order. A terminal status is authoritative when provided.
export function detectStuckPoints(
  run: Pick<Run, "steps"> & Partial<Pick<Run, "status">>,
  persona: Pick<Persona, "patience_steps">,
): StuckPoint[] {
  const { steps, status } = run;
  const points: StuckPoint[] = [];
  function record(type: StuckType, i: number, count = 1) {
    const [severity, reason, suggestion] = messages[type];
    points.push({
      type, severity, reason, suggestion,
      step_index: steps[i].index,
      evidence_steps: steps.slice(i + 1 - count, i + 1).map(s => s.index),
    });
  }

  let unchanged = 0, repeats = 0, stagnant = 0;
  let previousKey: string | null = null;
  for (const [i, step] of steps.entries()) {
    const last = i === steps.length - 1;
    if (last && (status === "error" || status === "timeout" || status === "blocked")) {
      record(status === "error" ? "engine_error" : status, i);
      break;
    }
    if (step.flags.includes("off_domain")) {
      record("blocked", i);
      break;
    }
    if (step.action.type === "done" || step.flags.includes("would_submit")) break;
    if (step.action.type === "give_up") {
      record("self_gave_up", i);
      break;
    }
    if ((status === undefined || status === "gave_up") && i + 1 >= persona.patience_steps) {
      record("patience_exhausted", i);
      break;
    }

    const prev = steps[i - 1];
    const sameScreen = prev && prev.url === step.url && !!step.screen_hash
      && prev.screen_hash === step.screen_hash;
    unchanged = sameScreen || step.flags.includes("no_visual_change") ? unchanged + 1 : 0;
    stagnant = sameScreen && step.progress <= prev.progress ? stagnant + 1 : 0;
    const key = actionKey(step);
    repeats = key !== null && key === previousKey ? repeats + 1 : 1;
    previousKey = key;

    // Emit each signal once per streak. Include the baseline for hash comparisons.
    if (repeats === repeatedActions) record("repeated_action", i, repeats);
    if (stagnant === stagnantActions) {
      record("no_progress", i, stagnant + 1);
    } else if (unchanged === unchangedActions) {
      record("no_visual_change", i, Math.min(i + 1, unchanged + 1));
    }
  }
  return points;
}
