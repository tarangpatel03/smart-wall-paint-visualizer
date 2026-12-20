import { Button } from '@/components/ui/Button'
import { SearchIcon } from '@/components/ui/icons/SearchIcon'

export interface DashboardNoResultsProps {
  onClearFilters: () => void
}

export const DashboardNoResults = ({ onClearFilters }: DashboardNoResultsProps) => (
  <div className="flex flex-col items-center gap-3 rounded-[26px_26px_26px_8px] bg-surface px-6 py-12 text-center shadow-sm">
    <span className="flex size-16 items-center justify-center rounded-[18px] bg-sky text-sky-ink shadow-[inset_5px_0_0_var(--color-sky-strip)]">
      <SearchIcon className="size-7" />
    </span>
    <h3 className="font-display text-[26px] leading-8">No designs found</h3>
    <p className="max-w-[340px] text-body text-ink-soft">Try a different name, or show all of your designs.</p>
    <Button variant="outline" onClick={onClearFilters}>
      Show all designs
    </Button>
  </div>
)
