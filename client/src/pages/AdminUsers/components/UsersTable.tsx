import { ADMIN_USER_GRID_CLASS } from '@/constants/adminUser.constant'
import { UserRow } from '@/pages/AdminUsers/components/UserRow'
import type { AdminUser } from '@/types/adminUser.type'

export interface UsersTableProps {
  users: AdminUser[]
}

export const UsersTable = ({ users }: UsersTableProps) => (
  <div className="lg:overflow-hidden lg:rounded-2xl lg:bg-surface lg:shadow-sm lg:ring-1 lg:ring-line">
    <div
      aria-hidden="true"
      className={`hidden border-b-[1.5px] border-line bg-linen px-5 py-3 text-caption font-bold text-ink-soft ${ADMIN_USER_GRID_CLASS}`}
    >
      <span>Name</span>
      <span>Email</span>
      <span>Role</span>
      <span>Joined</span>
      <span className="hidden xl:block">Projects</span>
    </div>
    <ul aria-label="Users" className="flex flex-col gap-3 lg:gap-0 lg:divide-y-[1.5px] lg:divide-line">
      {users.map((user, index) => (
        <UserRow key={user.id} user={user} index={index} />
      ))}
    </ul>
  </div>
)
