import type { ComponentType } from "react";

import { HighlightWord } from "@/components/ui";
import { HOW_TO_STEPS } from "@/constants";
import { ColourIllustration } from "./ColourIllustration";
import { SaveIllustration } from "./SaveIllustration";
import { SelectIllustration } from "./SelectIllustration";
import { StepCard } from "./StepCard";
import { UploadIllustration } from "./UploadIllustration";
import type { HowToStepId } from "@/types";

const ILLUSTRATIONS: Record<HowToStepId, ComponentType> = {
  upload: UploadIllustration,
  select: SelectIllustration,
  colour: ColourIllustration,
  save: SaveIllustration,
};

export const StepsSection = () => (
  <section
    id="steps"
    aria-labelledby="steps-title"
    className="flex scroll-mt-6 flex-col gap-6"
  >
    <h2 id="steps-title" className="font-display text-h3">
      Your four <HighlightWord tone="rose">steps</HighlightWord>
    </h2>
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {HOW_TO_STEPS.map((step) => {
        const Illustration = ILLUSTRATIONS[step.id];
        return (
          <StepCard key={step.id} step={step}>
            <Illustration />
          </StepCard>
        );
      })}
    </div>
  </section>
);
