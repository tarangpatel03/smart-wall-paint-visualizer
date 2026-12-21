import { HighlightWord } from '@/components/ui/HighlightWord'
import { HOW_TO_TIPS } from '@/constants/howToUse.constant'
import { TAG_FAMILY_CLASSES } from '@/utils/tag.util'

export const TipsSection = () => (
  <section id="tips" aria-labelledby="tips-title" className="flex scroll-mt-6 flex-col gap-6">
    <div className="flex flex-col gap-1.5">
      <h2 id="tips-title" className="font-display text-h3">
        Tips for the <HighlightWord tone="butter">best results</HighlightWord>
      </h2>
      <p className="text-body text-ink-soft">A few small habits make your preview look much closer to the real thing.</p>
    </div>
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {HOW_TO_TIPS.map(({ title, description, family, icon: Icon }) => {
        const classes = TAG_FAMILY_CLASSES[family]
        return (
          <div
            key={title}
            className={`relative flex flex-col gap-2.5 overflow-hidden rounded-[18px] py-5 pr-5 pl-[26px] before:absolute before:inset-y-0 before:left-0 before:w-2 ${classes.tile} ${classes.chipStrip}`}
          >
            <span className="flex size-11 items-center justify-center rounded-xl bg-surface/70">
              <Icon className="size-6" />
            </span>
            <h3 className="font-display text-xl leading-[26px]">{title}</h3>
            <p className="text-body text-ink/80">{description}</p>
          </div>
        )
      })}
    </div>
  </section>
)
