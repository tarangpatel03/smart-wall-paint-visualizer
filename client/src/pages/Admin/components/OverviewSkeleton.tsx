const blockClassName = 'animate-pulse rounded-2xl bg-linen'

export const OverviewSkeleton = () => (
  <div role="status" aria-label="Loading overview" className="flex flex-col gap-6">
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {[0, 1, 2, 3].map((index) => (
        <div key={index} className={`${blockClassName} h-[150px]`} />
      ))}
    </div>
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {[0, 1].map((index) => (
        <div key={index} className={`${blockClassName} h-[300px]`} />
      ))}
    </div>
    <div className={`${blockClassName} h-[360px]`} />
  </div>
)
