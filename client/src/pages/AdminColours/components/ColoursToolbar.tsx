import { Search } from 'lucide-react'

import { AdminSelect } from '@/components/ui/AdminSelect'
import { ADMIN_COLOUR_BRAND_FILTERS, ADMIN_COLOUR_STATUS_FILTERS } from '@/constants/adminColour.constant'
import type { AdminColourFilters } from '@/types/adminColour.type'

export interface ColoursToolbarProps {
  filters: AdminColourFilters
  onChange: (changes: Partial<AdminColourFilters>) => void
}

export const ColoursToolbar = ({ filters, onChange }: ColoursToolbarProps) => (
  <div className="flex flex-wrap items-center gap-3">
    <div className="relative flex h-12 max-w-[420px] min-w-[220px] flex-1 items-center gap-2.5 rounded-xl bg-surface px-3.5 shadow-[inset_0_0_0_1.5px_var(--color-field)] focus-within:shadow-[inset_0_0_0_2px_var(--color-brand-600)]">
      <Search className="size-5 flex-none text-ink-muted" />
      <input
        type="search"
        aria-label="Search colours"
        placeholder="Search name, HEX or code"
        value={filters.query}
        onChange={(event) => onChange({ query: event.target.value })}
        className="h-full min-w-0 flex-1 bg-transparent text-body font-medium outline-none placeholder:font-normal placeholder:text-ink-muted"
      />
    </div>
    <AdminSelect
      label="Brand"
      value={filters.brand}
      options={ADMIN_COLOUR_BRAND_FILTERS}
      onChange={(brand) => onChange({ brand })}
    />
    <AdminSelect
      label="Status"
      value={filters.status}
      options={ADMIN_COLOUR_STATUS_FILTERS}
      onChange={(status) => onChange({ status })}
    />
  </div>
)
