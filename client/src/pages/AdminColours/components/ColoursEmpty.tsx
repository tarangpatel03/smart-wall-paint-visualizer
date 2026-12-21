import { Palette, Plus, Search } from 'lucide-react'

import { Button } from '@/components/ui/Button'
import { TAG_FAMILY_CLASSES } from '@/utils/tag.util'

export interface ColoursEmptyProps {
  // No colours at all, or none that match the search and filters.
  variant: 'none' | 'no-match'
  onAdd: () => void
  onClearFilters: () => void
}

export const ColoursEmpty = ({ variant, onAdd, onClearFilters }: ColoursEmptyProps) => {
  const isNone = variant === 'none'
  const classes = TAG_FAMILY_CLASSES[isNone ? 'peach' : 'sky']
  const Icon = isNone ? Palette : Search

  return (
    <div className="flex flex-col items-center gap-3 rounded-[26px_26px_26px_8px] bg-surface px-8 py-12 text-center shadow-sm">
      <span className={`flex size-16 items-center justify-center rounded-[18px] ${classes.tile} ${classes.edgeWide}`}>
        <Icon className="size-7" />
      </span>
      <h2 className="font-display text-[26px] leading-8">{isNone ? 'No colours yet' : 'No colours match'}</h2>
      <p className="max-w-[360px] text-body text-ink-soft">
        {isNone
          ? 'Add your first colour so people can try it on their walls.'
          : 'Try a different name, HEX or code, or clear the filters.'}
      </p>
      {isNone ? (
        <Button onClick={onAdd}>
          <Plus /> Add colour
        </Button>
      ) : (
        <Button variant="outline" onClick={onClearFilters}>
          Clear filters
        </Button>
      )}
    </div>
  )
}
