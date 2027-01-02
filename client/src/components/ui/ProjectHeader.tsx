import type { ReactNode } from "react";

import { PROJECT_STEPS } from "@/constants";
import { StepProgress } from "./StepProgress";

export interface ProjectHeaderProps {
  title: ReactNode;
  description: string;
  // Zero-based index of the current step.
  currentIndex: number;
}

// Stepper and heading of a project page: one compact row from tablet up, so the photo fits.
export const ProjectHeader = ({
  title,
  description,
  currentIndex,
}: ProjectHeaderProps) => (
  <div className="flex flex-col gap-6 md:flex-row-reverse md:flex-wrap md:items-center md:justify-between md:gap-x-6 md:gap-y-3">
    <StepProgress steps={PROJECT_STEPS} currentIndex={currentIndex} isCompact />
    <section className="flex flex-col gap-2">
      <h1 className="font-display text-h3 md:text-h4 md:font-normal">
        {title}
      </h1>
      <p className="max-w-[640px] text-body-lg text-ink-soft md:hidden">
        {description}
      </p>
    </section>
  </div>
);
