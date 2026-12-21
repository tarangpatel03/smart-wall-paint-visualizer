import { HighlightWord } from '@/components/ui/HighlightWord'
import { HOW_TO_JUMP_LINKS } from '@/constants/howToUse.constant'
import { TAG_FAMILY_CLASSES } from '@/utils/tag.util'

export const HowToUseHero = () => (
  <section className="flex flex-col gap-5">
    <div className="flex flex-col gap-2.5">
      <h1 className="font-display text-h3 md:text-h2">
        Paint your room in <HighlightWord tone="butter">four easy steps</HighlightWord>
      </h1>
      <p className="max-w-[640px] text-body-lg text-ink-soft">
        No ladders, no mess. Upload a photo, choose your walls and try colours until one feels right. Here is how it works.
      </p>
    </div>
    <div className="flex flex-wrap gap-2">
      {HOW_TO_JUMP_LINKS.map(({ label, targetId, family }) => (
        <a
          key={targetId}
          href={`#${targetId}`}
          className={`inline-flex h-9 items-center gap-3 overflow-hidden rounded-lg pr-4 text-body-sm font-semibold before:w-3 before:self-stretch focus-visible:shadow-ring focus-visible:outline-none ${TAG_FAMILY_CLASSES[family].tag}`}
        >
          {label}
        </a>
      ))}
    </div>
  </section>
)
