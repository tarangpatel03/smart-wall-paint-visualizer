import { AdminSearchField } from '@/components/ui/AdminSearchField'
import { AdminSelect } from '@/components/ui/AdminSelect'
import { ADMIN_USER_ROLE_FILTERS } from '@/constants/adminUser.constant'
import type { AdminUserFilters } from '@/types/adminUser.type'

export interface UsersToolbarProps {
  filters: AdminUserFilters
  onChange: (changes: Partial<AdminUserFilters>) => void
}

export const UsersToolbar = ({ filters, onChange }: UsersToolbarProps) => (
  <div className="flex flex-wrap items-center gap-3">
    <AdminSearchField
      label="Search users"
      placeholder="Search name or email"
      value={filters.query}
      onChange={(query) => onChange({ query })}
    />
    <AdminSelect
      label="Role"
      value={filters.role}
      options={ADMIN_USER_ROLE_FILTERS}
      onChange={(role) => onChange({ role })}
    />
  </div>
)
