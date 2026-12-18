import { HighlightWord } from '@/components/ui/HighlightWord'
import { InfoIcon } from '@/components/ui/icons/InfoIcon'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EXAMPLES } from '@/constants/landing.constant'
import { ExampleCard } from '@/pages/Landing/components/ExampleCard'

export const ExamplesSection = () => (
  <section id="examples" className="page-container pt-16 pb-12 md:pt-20 xl:pt-24 xl:pb-16">
    <SectionHeading
      eyebrow="Examples"
      title={
        <>
          The same room, a different <HighlightWord tone="rose">colour</HighlightWord>
        </>
      }
      description="Drag each slider to compare. Rooms are drawn illustrations."
    />
    <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3 md:[&>:last-child]:col-span-2 xl:[&>:last-child]:col-span-1">
      {EXAMPLES.map((example) => (
        <ExampleCard key={example.room} {...example} />
      ))}
    </div>
    <div className="relative mt-10 flex items-start gap-3 overflow-hidden rounded-2xl bg-info-tint py-3.5 pr-4 pl-[26px] before:absolute before:inset-y-0 before:left-0 before:w-2.5 before:bg-info">
      <InfoIcon className="mt-px size-5 flex-none text-info" />
      <div className="flex flex-1 flex-col gap-1">
        <b className="text-[15px] leading-5">Results vary with lighting and screen</b>
        <span className="text-body-sm text-ink-soft">
          Use the preview as a guide, then test a paint sample on your own wall before you buy.
        </span>
      </div>
    </div>
  </section>
)
