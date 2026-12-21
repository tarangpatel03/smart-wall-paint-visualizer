import { COLOUR_GRID_CLASSES } from '@/pages/ColourLibrary/components/ColourGrid'

const SKELETON_COUNT = 8

const Bar = ({ className }: { className: string }) => <div className={`animate-pulse rounded-md bg-linen ${className}`} />

export const LibrarySkeleton = () => (
  <div aria-busy="true" aria-label="Loading colours" className={COLOUR_GRID_CLASSES}>
    {Array.from({ length: SKELETON_COUNT }, (_, index) => (
      <div key={index} className="overflow-hidden rounded-2xl bg-surface shadow-sm">
        <Bar className="h-[120px] rounded-none" />
        <div className="flex flex-col gap-2 px-3.5 pt-3 pb-3.5">
          <Bar className="h-5 w-[65%]" />
          <Bar className="h-3.5 w-[85%]" />
          <Bar className="h-3.5 w-[45%]" />
        </div>
      </div>
    ))}
  </div>
)
