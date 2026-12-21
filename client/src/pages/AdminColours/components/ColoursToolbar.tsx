import { AdminSearchField } from '@/components/ui/AdminSearchField'
import { AdminSelect } from '@/components/ui/AdminSelect'
import { ADMIN_COLOUR_BRAND_FILTERS, ADMIN_COLOUR_STATUS_FILTERS } from '@/constants/adminColour.constant'
import type { AdminColourFilters } from '@/types/adminColour.type'

export interface ColoursToolbarProps {
  filters: AdminColourFilters
  onChange: (changes: Partial<AdminColourFilters>) => void
}

export const ColoursToolbar = ({ filters, onChange }: ColoursToolbarProps) => (
  <div className="flex flex-wrap items-center gap-3">
    <AdminSearchField
      label="Search colours"
      placeholder="Search name, HEX or code"
      value={filters.query}
      onChange={(query) => onChange({ query })}
    />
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
