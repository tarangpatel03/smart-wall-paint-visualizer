import { HighlightWord, SectionHeading } from "@/components/ui";
import { HOW_STEPS } from "@/constants";
import { StepCard } from "./StepCard";

export const HowItWorksSection = () => (
  <section id="how" className="border-y-[1.5px] border-line bg-surface">
    <div className="page-container py-10 reveal md:py-14 xl:py-16">
      <SectionHeading
        eyebrow="How it works"
        title={
          <>
            Three simple <HighlightWord tone="peach">steps</HighlightWord>
          </>
        }
        description="No design skills needed. Follow the same three steps you will see in the editor."
      />
      <div className="mt-8 grid gap-4 md:mt-12 md:gap-6md:grid-cols-2 xl:grid-cols-3">
        {HOW_STEPS.map((step) => (
          <StepCard key={step.number} {...step} />
        ))}
      </div>
    </div>
  </section>
);
