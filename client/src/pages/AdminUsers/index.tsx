import { AdminPageHeader } from '@/components/ui'
import { ADMIN_USERS_TOTAL } from '@/constants'
import { useAdminUsers } from '@/hooks'
import {
  UsersNoMatch,
  UsersSkeleton,
  UsersTable,
  UsersToolbar,
} from './components'

const AdminUsers = () => {
  const { isLoading, filters, visibleUsers, updateFilters, clearFilters } = useAdminUsers()

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader title="Users" description="Everyone who has an account." />
      <UsersToolbar filters={filters} onChange={updateFilters} />
      {isLoading ? (
        <UsersSkeleton />
      ) : visibleUsers.length === 0 ? (
        <UsersNoMatch onClearFilters={clearFilters} />
      ) : (
        <>
          <UsersTable users={visibleUsers} />
          <p aria-live="polite" className="text-body-sm text-ink-muted">
            Showing {visibleUsers.length} of {ADMIN_USERS_TOTAL} users
          </p>
        </>
      )}
    </div>
  )
}

export default AdminUsers
