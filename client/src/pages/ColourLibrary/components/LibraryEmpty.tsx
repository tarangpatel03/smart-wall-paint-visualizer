import { Heart, Search } from 'lucide-react'

import { Button } from '@/components/ui/Button'

export interface LibraryEmptyProps {
  kind: 'no-results' | 'no-favourites'
  onAction: () => void
}

export const LibraryEmpty = ({ kind, onAction }: LibraryEmptyProps) => {
  const isNoResults = kind === 'no-results'

  return (
    <div className="flex flex-col items-center gap-3 rounded-[26px_26px_26px_8px] bg-surface px-6 py-12 text-center shadow-sm">
      <span
        className={`flex size-16 items-center justify-center rounded-[18px] ${
          isNoResults
            ? 'bg-sky text-sky-ink shadow-[inset_5px_0_0_var(--color-sky-strip)]'
            : 'bg-rose text-rose-ink shadow-[inset_5px_0_0_var(--color-rose-strip)]'
        }`}
      >
        {isNoResults ? <Search className="size-7" /> : <Heart className="size-7" />}
      </span>
      <h3 className="font-display text-[26px] leading-8">{isNoResults ? 'No colours found' : 'No favourites yet'}</h3>
      <p className="max-w-[380px] text-body text-ink-soft">
        {isNoResults
          ? 'Try a different name or code, or clear the filters to see every colour.'
          : 'Tap the heart on any colour to keep it here. Your favourites are easy to find when you start a project.'}
      </p>
      <Button variant="outline" onClick={onAction}>
        {isNoResults ? 'Clear all filters' : 'Browse all colours'}
      </Button>
    </div>
  )
}
