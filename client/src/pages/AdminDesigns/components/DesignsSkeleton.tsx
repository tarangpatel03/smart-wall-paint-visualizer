import { ADMIN_DESIGN_GRID_CLASS, ADMIN_DESIGNS_LOADING_CARDS } from '@/constants/adminDesign.constant'

const Bar = ({ className }: { className: string }) => <div className={`animate-pulse rounded-md bg-linen ${className}`} />

export const DesignsSkeleton = () => (
  <div role="status" aria-label="Loading designs" className={ADMIN_DESIGN_GRID_CLASS}>
    {Array.from({ length: ADMIN_DESIGNS_LOADING_CARDS }, (_, index) => (
      <div
        key={index}
        className="relative overflow-hidden rounded-2xl bg-surface shadow-sm before:absolute before:inset-y-0 before:left-0 before:w-2.5 before:bg-line"
      >
        <Bar className="ml-2.5 h-[148px] rounded-none" />
        <div className="flex flex-col gap-2.5 py-3.5 pr-4 pb-4 pl-6">
          <Bar className="h-5 w-[70%]" />
          <Bar className="h-3.5 w-[50%]" />
        </div>
      </div>
    ))}
  </div>
)
