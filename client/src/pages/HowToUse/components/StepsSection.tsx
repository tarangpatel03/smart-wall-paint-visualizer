import type { ComponentType } from 'react'

import { HighlightWord } from '@/components/ui/HighlightWord'
import { HOW_TO_STEPS } from '@/constants/howToUse.constant'
import { ColourIllustration } from '@/pages/HowToUse/components/ColourIllustration'
import { SaveIllustration } from '@/pages/HowToUse/components/SaveIllustration'
import { SelectIllustration } from '@/pages/HowToUse/components/SelectIllustration'
import { StepCard } from '@/pages/HowToUse/components/StepCard'
import { UploadIllustration } from '@/pages/HowToUse/components/UploadIllustration'
import type { HowToStepId } from '@/types/howToUse.type'

const ILLUSTRATIONS: Record<HowToStepId, ComponentType> = {
  upload: UploadIllustration,
  select: SelectIllustration,
  colour: ColourIllustration,
  save: SaveIllustration,
}

export const StepsSection = () => (
  <section id="steps" aria-labelledby="steps-title" className="flex scroll-mt-6 flex-col gap-6">
    <h2 id="steps-title" className="font-display text-h3">
      Your four <HighlightWord tone="rose">steps</HighlightWord>
    </h2>
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {HOW_TO_STEPS.map((step) => {
        const Illustration = ILLUSTRATIONS[step.id]
        return (
          <StepCard key={step.id} step={step}>
            <Illustration />
          </StepCard>
        )
      })}
    </div>
  </section>
)
