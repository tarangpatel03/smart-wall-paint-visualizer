import { DESIGN_GRID_CLASSES } from '@/pages/Dashboard/components/DesignGrid'

const SKELETON_COUNT = 8

const Bar = ({ className }: { className: string }) => <div className={`animate-pulse rounded-md bg-linen ${className}`} />

export const DesignSkeleton = () => (
  <div aria-busy="true" aria-label="Loading your designs" className={DESIGN_GRID_CLASSES}>
    {Array.from({ length: SKELETON_COUNT }, (_, index) => (
      <div key={index} className="relative overflow-hidden rounded-2xl bg-surface shadow-sm before:absolute before:inset-y-0 before:left-0 before:w-2.5 before:bg-line">
        <Bar className="ml-2.5 h-[148px] rounded-none" />
        <div className="flex flex-col gap-2.5 py-3.5 pr-4 pb-4 pl-6">
          <Bar className="h-5 w-[70%]" />
          <Bar className="h-3.5 w-[45%]" />
          <div className="mt-1.5 flex gap-1.5">
            <Bar className="size-[22px] rounded-full" />
            <Bar className="size-[22px] rounded-full" />
            <Bar className="size-[22px] rounded-full" />
          </div>
        </div>
      </div>
    ))}
  </div>
)
