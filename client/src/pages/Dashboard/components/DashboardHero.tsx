import { ButtonLink } from '@/components/ui/ButtonLink'
import { HighlightWord } from '@/components/ui/HighlightWord'
import { PlusIcon } from '@/components/ui/icons/PlusIcon'
import { MOCK_USER } from '@/constants/app.constant'
import { ROUTE_PATHS } from '@/constants/navigation.constant'

export interface DashboardHeroProps {
  subline: string
}

const FIRST_NAME = MOCK_USER.name.split(' ')[0]

export const DashboardHero = ({ subline }: DashboardHeroProps) => (
  <section className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
    <div className="flex flex-col gap-2">
      <h1 className="font-display text-h3 md:text-h2">
        Hello, <HighlightWord tone="butter">{FIRST_NAME}</HighlightWord>
      </h1>
      <p className="text-body-lg text-ink-soft">{subline}</p>
    </div>
    <ButtonLink to={ROUTE_PATHS.upload} size="lg" className="self-start sm:self-auto">
      <PlusIcon />
      New project
    </ButtonLink>
  </section>
)
