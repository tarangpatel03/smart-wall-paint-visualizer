import { PAINT_CARDS } from '@/constants/landing.constant'
import { PaintFanCard } from '@/pages/Landing/components/PaintFanCard'

// A fan of paint cards held by one pin. Decoration only.
export const PaintFan = () => (
  <div aria-hidden="true" className="relative mr-5 hidden h-[290px] w-[380px] flex-none lg:block max-xl:h-60 max-xl:w-[300px] max-xl:overflow-hidden">
    <div className="relative h-80 w-[420px] origin-top-left scale-90">
      {PAINT_CARDS.map((card) => (
        <PaintFanCard key={card.name} {...card} />
      ))}
      <span className="absolute top-[252px] left-7 size-[22px] rounded-full bg-ink shadow-sm" />
    </div>
  </div>
)
