import { Tag } from '@/components/ui/Tag'
import { ADMIN_USER_GRID_CLASS, ADMIN_USER_ROLE_FAMILY, ADMIN_USER_TINTS } from '@/constants/adminUser.constant'
import type { AdminUser } from '@/types/adminUser.type'
import { getInitials } from '@/utils/adminUser.util'
import { TAG_FAMILY_CLASSES } from '@/utils/tag.util'

export interface UserRowProps {
  user: AdminUser
  index: number
}

const cellLabelClassName = 'w-16 flex-none text-caption text-ink-muted lg:hidden'

export const UserRow = ({ user, index }: UserRowProps) => {
  const tint = TAG_FAMILY_CLASSES[ADMIN_USER_TINTS[index % ADMIN_USER_TINTS.length]]

  return (
    <li
      className={`flex flex-col gap-2.5 rounded-2xl bg-surface p-4 shadow-sm ring-1 ring-line lg:rounded-none lg:bg-transparent lg:px-5 lg:py-3.5 lg:shadow-none lg:ring-0 ${ADMIN_USER_GRID_CLASS}`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span
          className={`flex size-10 flex-none items-center justify-center rounded-xl font-display text-body ${tint.tile} ${tint.edgeWide}`}
        >
          {getInitials(user.name)}
        </span>
        <b className="truncate text-body font-bold">{user.name}</b>
      </div>
      <div className="flex items-center gap-2">
        <span className={cellLabelClassName}>Email</span>
        <span className="text-body-sm [overflow-wrap:anywhere]">{user.email}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className={cellLabelClassName}>Role</span>
        <Tag family={ADMIN_USER_ROLE_FAMILY[user.role]}>{user.role}</Tag>
      </div>
      <div className="flex items-center gap-2">
        <span className={cellLabelClassName}>Joined</span>
        <span className="text-body-sm">{user.joined}</span>
      </div>
      <div className="flex items-center gap-2 lg:hidden xl:flex">
        <span className={cellLabelClassName}>Projects</span>
        <span className="font-mono text-body-sm">{user.projects}</span>
      </div>
    </li>
  )
}
