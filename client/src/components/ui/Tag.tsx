import type { ReactNode } from 'react'

import type { TagFamily } from '@/types/tag.type'
import { TAG_FAMILY_CLASSES } from '@/utils/tag.util'

export interface TagProps {
  family: TagFamily
  children: ReactNode
  className?: string
}

export const Tag = ({ family, children, className = '' }: TagProps) => (
  <span
    className={`inline-flex h-7 flex-none items-center gap-2 overflow-hidden rounded-lg pr-3 text-caption font-semibold whitespace-nowrap before:w-2.5 before:self-stretch ${TAG_FAMILY_CLASSES[family].tag} ${className}`}
  >
    {children}
  </span>
)
