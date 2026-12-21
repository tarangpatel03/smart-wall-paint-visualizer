import { ActivityRow } from '@/pages/Admin/components/ActivityRow'
import type { AdminActivity } from '@/types/admin.type'

export interface ActivityListProps {
  activity: AdminActivity[]
}

export const ActivityList = ({ activity }: ActivityListProps) => (
  <section className="flex flex-col gap-3">
    <h2 className="text-h5 font-bold">Recent activity</h2>
    <ul className="flex flex-col divide-y-[1.5px] divide-line overflow-hidden rounded-2xl bg-surface shadow-sm ring-1 ring-line">
      {activity.map((item) => (
        <ActivityRow key={item.id} activity={item} />
      ))}
    </ul>
  </section>
)
