import type { Step } from "@ghost-user/shared";

export function actionText(step: Step) {
  const a = step.action;
  switch (a.type) {
    case "click":
      return `click "${a.label ?? `#${a.element_id}`}"`;
    case "type":
      return `type "${a.text ?? ""}"`;
    case "select":
      return `select "${a.value ?? ""}"`;
    case "give_up":
      return `give up: ${a.reason ?? ""}`;
    default:
      return a.type;
  }
}
