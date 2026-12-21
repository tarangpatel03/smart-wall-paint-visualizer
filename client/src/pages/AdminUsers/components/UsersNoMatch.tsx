import { Search } from 'lucide-react'

import { Button } from '@/components/ui/Button'
import { TAG_FAMILY_CLASSES } from '@/utils/tag.util'

export interface UsersNoMatchProps {
  onClearFilters: () => void
}

export const UsersNoMatch = ({ onClearFilters }: UsersNoMatchProps) => (
  <div className="flex flex-col items-center gap-3 rounded-[26px_26px_26px_8px] bg-surface px-8 py-12 text-center shadow-sm">
    <span
      className={`flex size-16 items-center justify-center rounded-[18px] ${TAG_FAMILY_CLASSES.sky.tile} ${TAG_FAMILY_CLASSES.sky.edgeWide}`}
    >
      <Search className="size-7" />
    </span>
    <h2 className="font-display text-[26px] leading-8">No users match</h2>
    <p className="max-w-[360px] text-body text-ink-soft">Try a different name or email, or show everyone.</p>
    <Button variant="outline" onClick={onClearFilters}>
      Show all users
    </Button>
  </div>
)
