import { AdminPageHeader } from '@/components/ui/AdminPageHeader'
import { ADMIN_USERS_TOTAL } from '@/constants/adminUser.constant'
import { useAdminUsers } from '@/hooks/useAdminUsers'
import { UsersNoMatch } from '@/pages/AdminUsers/components/UsersNoMatch'
import { UsersSkeleton } from '@/pages/AdminUsers/components/UsersSkeleton'
import { UsersTable } from '@/pages/AdminUsers/components/UsersTable'
import { UsersToolbar } from '@/pages/AdminUsers/components/UsersToolbar'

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
