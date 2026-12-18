import type { ReactNode } from 'react'

import type { TagFamily } from '@/types/tag.type'
import { TAG_FAMILY_CLASSES } from '@/utils/tag.util'

export interface ChipCardProps {
  family: TagFamily
  hole?: boolean
  children: ReactNode
  className?: string
}

// Paint chip card: coloured strip on the left and an optional punched hole.
export const ChipCard = ({ family, hole = false, children, className = '' }: ChipCardProps) => (
  <div
    className={`relative overflow-hidden rounded-2xl bg-surface shadow-sm before:absolute before:inset-y-0 before:left-0 before:z-[2] before:w-2.5 ${TAG_FAMILY_CLASSES[family].chipStrip} ${
      hole
        ? 'after:absolute after:top-3.5 after:right-3.5 after:z-[3] after:size-3 after:rounded-full after:bg-canvas after:shadow-[inset_0_1px_2px_rgb(60_40_10/0.3)]'
        : ''
    } ${className}`}
  >
    {children}
  </div>
)
