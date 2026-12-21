import { Plus } from 'lucide-react'

import { ButtonLink } from '@/components/ui/ButtonLink'
import { HighlightWord } from '@/components/ui/HighlightWord'
import { ROUTE_PATHS } from '@/constants/navigation.constant'

export const HowToUseCta = () => (
  <section
    aria-labelledby="how-cta-title"
    className="flex flex-col items-stretch justify-between gap-8 rounded-organic bg-brand-50 px-6 py-8 shadow-[inset_0_0_0_1.5px_var(--color-brand-100)] md:flex-row md:items-center md:p-12 xl:px-16 xl:py-14"
  >
    <div className="flex max-w-[560px] flex-col gap-2.5">
      <h2 id="how-cta-title" className="font-display text-h3">
        Ready to try your first <HighlightWord tone="peach">colour</HighlightWord>?
      </h2>
      <p className="text-body-lg text-ink-soft">Pick a room, upload a photo and see it in a new shade in minutes.</p>
    </div>
    <div className="flex flex-wrap gap-3 max-md:flex-col">
      <ButtonLink to={ROUTE_PATHS.upload} size="lg" className="max-md:w-full">
        <Plus aria-hidden="true" /> Start a project
      </ButtonLink>
      <ButtonLink to={ROUTE_PATHS.dashboard} variant="ghost" size="lg" className="max-md:w-full">
        Back to dashboard
      </ButtonLink>
    </div>
  </section>
)
