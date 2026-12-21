import { Tag } from '@/components/ui/Tag'
import type { AdminActivity } from '@/types/admin.type'
import { TAG_FAMILY_CLASSES } from '@/utils/tag.util'

export interface ActivityRowProps {
  activity: AdminActivity
}

export const ActivityRow = ({ activity }: ActivityRowProps) => (
  <li className="flex items-center gap-3.5 px-5 py-3.5">
    <span
      className={`flex size-10 flex-none items-center justify-center rounded-xl font-display text-body ${TAG_FAMILY_CLASSES[activity.tileFamily].tile} ${TAG_FAMILY_CLASSES[activity.tileFamily].edgeWide}`}
    >
      {activity.initials}
    </span>
    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
      <p className="text-body-sm text-ink-soft">
        <b className="font-bold text-ink">{activity.name}</b> {activity.action}
        {activity.subject && (
          <>
            {' '}
            <b className="font-bold text-ink">{activity.subject}</b>
          </>
        )}
      </p>
      <span className="text-caption text-ink-muted">{activity.time}</span>
    </div>
    <Tag family={activity.kindFamily}>{activity.kind}</Tag>
  </li>
)
