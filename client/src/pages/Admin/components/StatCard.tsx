import { ArrowDown, ArrowUp } from 'lucide-react'

import { Tag } from '@/components/ui/Tag'
import { ADMIN_STATS_COMPARISON } from '@/constants/admin.constant'
import type { AdminStat } from '@/types/admin.type'
import { TAG_FAMILY_CLASSES } from '@/utils/tag.util'

export interface StatCardProps {
  stat: AdminStat
}

export const StatCard = ({ stat }: StatCardProps) => {
  const classes = TAG_FAMILY_CLASSES[stat.family]
  const TrendIcon = stat.trendDirection === 'up' ? ArrowUp : ArrowDown

  return (
    <div
      className={`relative flex flex-col gap-3 overflow-hidden rounded-2xl py-5 pr-5 pl-7 before:absolute before:inset-y-0 before:left-0 before:w-2.5 ${classes.tile} ${classes.chipStrip}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-body-sm font-semibold">{stat.label}</span>
        <stat.icon className="size-5 flex-none" />
      </div>
      <span className="font-display text-h2 leading-none">{stat.value}</span>
      <div className="flex flex-wrap items-center gap-2">
        <Tag family={stat.trendFamily}>
          <TrendIcon className="size-3.5" />
          {stat.trend}
        </Tag>
        <span className="text-caption">{ADMIN_STATS_COMPARISON}</span>
      </div>
    </div>
  )
}
