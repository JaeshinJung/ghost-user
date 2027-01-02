import type { Step } from "@ghost-user/shared";

export default function Screenshot({ step, className }: { step: Step; className: string }) {
  if (/^(https?:|data:|blob:)/.test(step.screenshot_url)) {
    return <img src={step.screenshot_url} alt={`Step ${step.index}`} className={`${className} object-cover object-top`} />;
  }
  return (
    <div className={`${className} flex items-center justify-center bg-zinc-800 text-xs text-zinc-500`}>
      step {step.index}
    </div>
  );
}
