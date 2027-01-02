import { ArrowDown, ArrowUp } from "lucide-react";

import { Tag } from "@/components/ui";
import {
  ADMIN_STATS_COMPARISON,
  ADMIN_STATS_NO_COMPARISON,
  ADMIN_TREND_FAMILIES,
} from "@/constants";
import { useCountUp } from "@/hooks";
import type { AdminStat } from "@/types";
import { TAG_FAMILY_CLASSES } from "@/utils";

export interface StatCardProps {
  stat: AdminStat;
}

export const StatCard = ({ stat }: StatCardProps) => {
  const classes = TAG_FAMILY_CLASSES[stat.family];
  const countedValue = useCountUp(stat.value);

  return (
    <div
      className={`relative flex flex-col gap-3 overflow-hidden rounded-2xl py-5 pr-5 pl-7 before:absolute before:inset-y-0 before:left-0 before:w-2.5 ${classes.tile} ${classes.chipStrip}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-body-sm font-semibold">{stat.label}</span>
        <stat.icon className="size-5 flex-none" />
      </div>
      <span className="font-display text-h2 leading-none">
        <span aria-hidden="true">{countedValue}</span>
        <span className="sr-only">{stat.value}</span>
      </span>
      <div className="flex flex-wrap items-center gap-2">
        {stat.trend && (
          <Tag family={ADMIN_TREND_FAMILIES[stat.trend.direction]}>
            {stat.trend.direction === "up" && <ArrowUp className="size-3.5" />}
            {stat.trend.direction === "down" && (
              <ArrowDown className="size-3.5" />
            )}
            {stat.trend.text}
          </Tag>
        )}
        <span className="text-caption">
          {stat.trend ? ADMIN_STATS_COMPARISON : ADMIN_STATS_NO_COMPARISON}
        </span>
      </div>
    </div>
  );
};
