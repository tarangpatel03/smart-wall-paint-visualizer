import { HighlightWord } from '@/components/ui/HighlightWord'
import { BrushIcon } from '@/components/ui/icons/BrushIcon'
import { Tag } from '@/components/ui/Tag'
import { HERO_BULLETS } from '@/constants/landing.constant'
import { HeroPreview } from '@/pages/Landing/components/HeroPreview'
import type { ColourSample, FinishOption } from '@/types/landing.type'
import { getButtonClassName } from '@/utils/button.util'
import { TAG_FAMILY_CLASSES } from '@/utils/tag.util'

export interface HeroSectionProps {
  colour: ColourSample
  finish: FinishOption
  onSelectColour: (id: number) => void
  onSelectFinish: (index: number) => void
}

export const HeroSection = (props: HeroSectionProps) => (
  <section className="page-container py-8 md:py-14 xl:py-[72px] xl:pb-24">
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:gap-16">
      <div className="flex flex-col gap-7">
        <Tag family="aqua" className="self-start">
          Wall paint visualizer
        </Tag>
        <h1 className="font-display text-[34px] leading-10 tracking-[-0.01em] md:text-h1">
          See your walls in a new <HighlightWord tone="butter">colour</HighlightWord> before you paint
        </h1>
        <p className="max-w-[480px] text-body-lg text-ink-soft">
          Upload a photo of your room, paint the walls with real colours and compare before and after. Pick a colour on
          the right to see it work.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#try" className={`${getButtonClassName('primary', 'lg', false)} max-md:flex-1`}>
            <BrushIcon />
            Try it
          </a>
          <a href="#how" className={`${getButtonClassName('secondary', 'lg', false)} max-md:flex-1`}>
            See how it works
          </a>
        </div>
        <ul className="mt-2 flex flex-col gap-3">
          {HERO_BULLETS.map(({ text, family, icon: Icon }) => (
            <li key={text} className="flex items-center gap-3">
              <span
                className={`flex size-9 flex-none items-center justify-center rounded-[10px] ${TAG_FAMILY_CLASSES[family].tile} ${TAG_FAMILY_CLASSES[family].edge}`}
              >
                <Icon />
              </span>
              <span className="text-body-sm text-ink-soft">{text}</span>
            </li>
          ))}
        </ul>
      </div>
      <HeroPreview {...props} />
    </div>
  </section>
)
