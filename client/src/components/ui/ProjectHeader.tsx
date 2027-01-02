import type { ReactNode } from "react";

import { PROJECT_STEPS } from "@/constants";
import { StepProgress } from "./StepProgress";

export interface ProjectHeaderProps {
  title: ReactNode;
  description: string;
  // Zero-based index of the current step.
  currentIndex: number;
  // Below tablet: no description and a smaller heading, to bring the content up.
  isTightOnPhones?: boolean;
  // Width of the stepper, to line it up with the page's right panel.
  stepperClassName: string;
}

// Stepper and heading of a project page: one compact row from tablet up, so the photo fits.
export const ProjectHeader = ({
  title,
  description,
  currentIndex,
  isTightOnPhones = false,
  stepperClassName,
}: ProjectHeaderProps) => (
  <div
    className={`flex flex-col md:flex-row-reverse md:flex-wrap md:items-center md:justify-between md:gap-x-6 md:gap-y-3 ${isTightOnPhones ? "gap-3" : "gap-6"}`}
  >
    <div className={stepperClassName}>
      <StepProgress
        steps={PROJECT_STEPS}
        currentIndex={currentIndex}
        isCompact
      />
    </div>
    <section className="flex flex-col gap-2">
      <h1
        className={`font-display md:text-h4 md:font-normal ${isTightOnPhones ? "text-h4 font-normal" : "text-h3"}`}
      >
        {title}
      </h1>
      {!isTightOnPhones && (
        <p className="max-w-[640px] text-body-lg text-ink-soft md:hidden">
          {description}
        </p>
      )}
    </section>
  </div>
);
