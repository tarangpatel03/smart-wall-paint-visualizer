import { ChipCard } from '@/components/ui/ChipCard'
import { ColourBlock } from '@/components/ui/ColourBlock'
import { Tag } from '@/components/ui/Tag'
import { BeforeAfterSlider } from '@/pages/Landing/components/BeforeAfterSlider'
import type { ExampleItem } from '@/types/landing.type'

export const ExampleCard = ({ room, title, family, colour, finish }: ExampleItem) => (
  <ChipCard family={family} hole>
    <div className="ml-2.5">
      <BeforeAfterSlider room={room} wallColour={colour.hex} sheen={finish.sheen} className="h-[260px]" />
    </div>
    <div className="flex flex-col gap-2 py-4 pr-[18px] pb-5 pl-[26px]">
      <div className="flex items-center justify-between">
        <span className="text-h5">{title}</span>
        <Tag family={family}>{finish.name}</Tag>
      </div>
      <div className="flex items-center gap-2.5">
        <ColourBlock hex={colour.hex} className="size-6 flex-none rounded-full" />
        <span className="font-display text-[18px] leading-6">{colour.name}</span>
        <span className="font-mono text-caption text-ink-muted">
          {colour.code} · {colour.hex}
        </span>
      </div>
    </div>
  </ChipCard>
)
