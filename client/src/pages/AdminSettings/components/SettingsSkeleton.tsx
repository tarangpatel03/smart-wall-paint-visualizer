const blockClassName = 'animate-pulse rounded-[22px] bg-linen'

export const SettingsSkeleton = () => (
  <div role="status" aria-label="Loading settings" className="flex flex-col gap-5">
    <div className={`${blockClassName} h-[140px]`} />
    <div className={`${blockClassName} h-[260px]`} />
    <div className={`${blockClassName} h-[150px]`} />
  </div>
)
