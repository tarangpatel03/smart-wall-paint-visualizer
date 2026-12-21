import { ADMIN_COLOURS_LOADING_ROWS } from '@/constants/adminColour.constant'

export const ColoursSkeleton = () => (
  <div role="status" aria-label="Loading colours" className="flex flex-col gap-3">
    {Array.from({ length: ADMIN_COLOURS_LOADING_ROWS }, (_, index) => (
      <div key={index} className="h-16 animate-pulse rounded-2xl bg-linen" />
    ))}
  </div>
)
