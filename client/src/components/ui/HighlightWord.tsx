import type { ReactNode } from 'react'

import type { HighlightTone } from '@/types/tag.type'
import { HIGHLIGHT_FILL_CLASSES } from '@/utils/tag.util'

export interface HighlightWordProps {
  tone: HighlightTone
  children: ReactNode
}

// A word with a roller stroke of colour behind it.
export const HighlightWord = ({ tone, children }: HighlightWordProps) => (
  <span className="relative z-0 inline-block">
    <svg
      viewBox="0 0 100 20"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute -bottom-[0.02em] -left-[0.12em] -z-10 h-[0.46em] w-[calc(100%_+_0.24em)]"
    >
      <path
        d="M1 7 C14 2 30 9 50 5 S86 3 99 6 L98 15 C84 19 66 13 48 17 S14 18 2 16 Z"
        className={HIGHLIGHT_FILL_CLASSES[tone]}
      />
    </svg>
    {children}
  </span>
)
