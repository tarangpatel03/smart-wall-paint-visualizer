import { ADMIN_USERS_LOADING_ROWS } from '@/constants/adminUser.constant'

export const UsersSkeleton = () => (
  <div role="status" aria-label="Loading users" className="flex flex-col gap-3">
    {Array.from({ length: ADMIN_USERS_LOADING_ROWS }, (_, index) => (
      <div key={index} className="h-16 animate-pulse rounded-2xl bg-linen" />
    ))}
  </div>
)
