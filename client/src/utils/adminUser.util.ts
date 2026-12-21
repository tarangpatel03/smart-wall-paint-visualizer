import { ALL_ROLES } from '@/constants/adminUser.constant'
import type { AdminUser, AdminUserFilters } from '@/types/adminUser.type'

export const filterAdminUsers = (users: AdminUser[], filters: AdminUserFilters) => {
  const query = filters.query.trim().toLowerCase()

  return users.filter((user) => {
    const matchesQuery = !query || `${user.name} ${user.email}`.toLowerCase().includes(query)
    const matchesRole = filters.role === ALL_ROLES || user.role === filters.role

    return matchesQuery && matchesRole
  })
}

export const getInitials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
