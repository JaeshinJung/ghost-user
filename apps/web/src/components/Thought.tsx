import type { Step } from "@ghost-user/shared";

// thought_en is an optional contract field (#23). Shown first when the persona thinks in another language.
type StepWithTranslation = Step & { thought_en?: string };

export default function Thought({ step, className = "" }: { step: Step; className?: string }) {
  const { thought, thought_en } = step as StepWithTranslation;
  if (!thought_en || thought_en === thought) return <p className={className}>“{thought}”</p>;
  return (
    <div className={className}>
      <p>“{thought_en}”</p>
      <p lang="ko" className="mt-0.5 text-xs text-zinc-500">{thought}</p>
    </div>
  );
}
