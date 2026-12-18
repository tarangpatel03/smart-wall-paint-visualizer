import type { PaintCardItem } from '@/types/landing.type'
import { TAG_FAMILY_CLASSES } from '@/utils/tag.util'

export const PaintFanCard = ({ name, family, rotateClassName }: PaintCardItem) => {
  const classes = TAG_FAMILY_CLASSES[family]

  return (
    <div
      className={`absolute top-2.5 left-[30px] h-[290px] w-[78px] origin-[39px_262px] overflow-hidden rounded-t-2xl rounded-b-[10px] shadow-sm ${classes.fanCard} ${rotateClassName}`}
    >
      <div className={`h-44 ${classes.fanBlock}`} />
      <div className="pt-2.5 text-center font-display text-caption">{name}</div>
      <span className="absolute bottom-3.5 left-[33px] size-3 rounded-full bg-canvas shadow-[inset_0_1px_2px_rgb(60_40_10/0.3)]" />
    </div>
  )
}
