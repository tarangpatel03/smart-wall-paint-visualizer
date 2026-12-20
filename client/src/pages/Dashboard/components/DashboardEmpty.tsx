import { ButtonLink } from '@/components/ui/ButtonLink'
import { HighlightWord } from '@/components/ui/HighlightWord'
import { PlusIcon } from '@/components/ui/icons/PlusIcon'
import { UploadIcon } from '@/components/ui/icons/UploadIcon'
import { ROUTE_PATHS } from '@/constants/navigation.constant'

export const DashboardEmpty = () => (
  <section className="flex flex-col items-center gap-3.5 rounded-[26px_26px_26px_8px] bg-surface px-6 py-12 text-center shadow-sm md:px-8 md:py-14">
    <span className="flex size-16 items-center justify-center rounded-[18px] bg-peach text-peach-ink shadow-[inset_5px_0_0_var(--color-peach-strip)]">
      <UploadIcon className="size-7" />
    </span>
    <h2 className="font-display text-h3">
      No designs <HighlightWord tone="peach">yet</HighlightWord>
    </h2>
    <p className="max-w-[420px] text-body-lg text-ink-soft">
      Upload a photo of a room and try your first colour. Your saved designs will appear here.
    </p>
    <div className="mt-2 flex flex-wrap justify-center gap-3">
      <ButtonLink to={ROUTE_PATHS.upload} size="lg">
        <PlusIcon />
        Start your first project
      </ButtonLink>
      <ButtonLink to={ROUTE_PATHS.howToUse} variant="ghost" size="lg">
        See how it works
      </ButtonLink>
    </div>
  </section>
)
