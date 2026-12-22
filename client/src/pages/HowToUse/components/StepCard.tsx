import type { ReactNode } from "react";

import { Tag } from "@/components/ui";
import type { HowToStep } from "@/types";

export interface StepCardProps {
  step: HowToStep;
  children: ReactNode;
}

export const StepCard = ({ step, children }: StepCardProps) => (
  <article className="flex flex-col overflow-hidden rounded-[22px_22px_22px_8px] bg-surface shadow-sm">
    <div className="relative h-44 overflow-hidden bg-linen">{children}</div>
    <div className="flex flex-col gap-2 px-5 pt-[18px] pb-[22px]">
      <Tag
        family={step.family}
        className="h-9 gap-3 self-start rounded-lg pr-4 text-body-sm before:w-3"
      >
        {step.label}
      </Tag>
      <h3 className="mt-1 font-display text-[22px] leading-7">{step.title}</h3>
      <p className="text-body text-ink-soft">{step.description}</p>
    </div>
  </article>
);
