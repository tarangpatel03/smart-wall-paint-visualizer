import { Fragment } from "react";

import { Check } from "lucide-react";

export interface StepProgressProps {
  steps: string[];
  // Zero-based index of the current step.
  currentIndex: number;
}

const getConnectorClasses = (index: number, currentIndex: number) => {
  if (index < currentIndex) return "bg-aqua-strip";
  if (index === currentIndex)
    return "bg-[linear-gradient(90deg,var(--color-aqua-strip)_50%,var(--color-line)_50%)]";
  return "bg-line";
};

const getStepClasses = (index: number, currentIndex: number) => {
  if (index < currentIndex)
    return "bg-aqua text-aqua-ink shadow-[inset_0_-3px_0_var(--color-aqua-strip)]";
  if (index === currentIndex)
    return "bg-brand-600 text-white shadow-[inset_0_-3px_0_var(--color-brand-800)]";
  return "bg-surface text-ink-muted shadow-[inset_0_0_0_1.5px_var(--color-line),inset_0_-3px_0_var(--color-line)]";
};

const getNumberClasses = (index: number, currentIndex: number) => {
  if (index < currentIndex) return "bg-aqua-strip text-white";
  if (index === currentIndex) return "bg-butter text-butter-ink";
  return "bg-linen text-ink-soft";
};

export const StepProgress = ({ steps, currentIndex }: StepProgressProps) => (
  <nav aria-label="Progress">
    <div className="hidden w-full items-center md:flex">
      {steps.map((step, index) => (
        <Fragment key={step}>
          <span
            aria-current={index === currentIndex ? "step" : undefined}
            className={`inline-flex h-12 flex-none items-center gap-2.5 rounded-[14px] pr-[18px] pl-1.5 text-[15px] leading-5 font-bold ${getStepClasses(index, currentIndex)}`}
          >
            <span
              className={`inline-flex size-9 items-center justify-center rounded-[10px] font-display text-lg leading-none font-normal ${getNumberClasses(index, currentIndex)}`}
            >
              {index < currentIndex ? (
                <Check className="size-4 stroke-3" />
              ) : (
                index + 1
              )}
            </span>
            {step}
          </span>
          {index < steps.length - 1 && (
            <span
              className={`mx-[-2px] h-2 min-w-5 flex-1 rounded-full ${getConnectorClasses(index, currentIndex)}`}
            />
          )}
        </Fragment>
      ))}
    </div>
    <div className="flex w-full flex-col gap-2.5 md:hidden">
      <div className="flex items-center justify-between">
        <span className="text-h6 text-ink-muted uppercase">
          Step {currentIndex + 1} of {steps.length}
        </span>
        <b className="text-[15px]">{steps[currentIndex]}</b>
      </div>
      <div className="flex gap-1.5">
        {steps.map((step, index) => (
          <span
            key={step}
            className={`h-2 flex-1 rounded-full ${index <= currentIndex ? "bg-brand-600" : "bg-line"}`}
          />
        ))}
      </div>
    </div>
  </nav>
);
