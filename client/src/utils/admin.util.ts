import type {
  Overview,
  OverviewActivity,
  OverviewPoint,
  OverviewStat,
} from "@shared";

import {
  ADMIN_ACTIVITY_KINDS,
  ADMIN_STAT_CARDS,
  DELETED_USER_NAME,
} from "@/constants";
import type {
  AdminActivity,
  AdminChartData,
  AdminOverview,
  AdminTrend,
} from "@/types";

import { getInitials, getJoinedLabel } from "./adminUser.util";
import { getCardTint } from "./dashboard.util";

export const CHART_VIEW_SIZE = 100;

// Turns values into line and area paths on a 100 x 100 box (top is the max value).
export const buildLineChartPaths = (values: number[], max: number) => {
  const step = CHART_VIEW_SIZE / (values.length - 1);
  const points = values.map((value, index) => ({
    x: index * step,
    y: CHART_VIEW_SIZE - (value / max) * CHART_VIEW_SIZE,
  }));
  const line = points
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"}${point.x.toFixed(2)} ${point.y.toFixed(2)}`,
    )
    .join(" ");
  const area = `${line} L${CHART_VIEW_SIZE} ${CHART_VIEW_SIZE} L0 ${CHART_VIEW_SIZE} Z`;
  const last = points[points.length - 1];

  return { line, area, points, lastPoint: last };
};

// A stat mid count: every number in the text scaled by `progress` (0 to 1), the rest kept.
export const getCountUpText = (value: string, progress: number) =>
  progress >= 1
    ? value
    : value.replace(/\d[\d,]*/g, (digits) =>
        Math.round(
          Number(digits.replaceAll(",", "")) * progress,
        ).toLocaleString("en-US"),
      );

// Bar height as a percentage of the chart height.
export const getBarHeightPercent = (value: number, max: number) =>
  Math.round((value / max) * 100);

// Null when there is nothing to compare with.
export const getTrend = ({
  current,
  previous,
}: OverviewStat): AdminTrend | null => {
  if (previous === 0) return null;
  const percent = Math.round(((current - previous) / previous) * 100);
  return {
    text: `${Math.abs(percent).toLocaleString("en-US")}%`,
    direction: percent > 0 ? "up" : percent < 0 ? "down" : "same",
  };
};

// Three equal, round steps that fit the highest value.
export const getChartScale = (values: number[]) => {
  const needed = Math.max(1, Math.ceil(Math.max(...values) / 3));
  const power = 10 ** Math.floor(Math.log10(needed));
  const factor = [1, 2, 5, 10].find((size) => size * power >= needed) ?? 10;
  const step = factor * power;
  return {
    max: step * 3,
    yLabels: [3, 2, 1, 0].map((count) =>
      (count * step).toLocaleString("en-US"),
    ),
  };
};

// "Dec 9". The dates are UTC days.
const getDayLabel = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

const toChartData = (points: OverviewPoint[]): AdminChartData => {
  const values = points.map(({ count }) => count);
  const labels = points.map(({ date }) => getDayLabel(date));
  return {
    values,
    labels,
    // Four labels, spread evenly from the first to the last.
    xLabels: [0, 1, 2, 3].map(
      (part) => labels[Math.round((part / 3) * (labels.length - 1))],
    ),
    ...getChartScale(values),
  };
};

// "42s", "8m 42s" or "1h 5m"
export const getDurationLabel = (totalSeconds: number) => {
  const seconds = Math.round(totalSeconds);
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ${seconds % 60}s`;
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
};

const countText = (count: number, unit: string) =>
  `${count} ${unit}${count === 1 ? "" : "s"} ago`;

// "2 min ago", "3 hours ago", "5 days ago", then the date.
export const getTimeAgo = (createdAt: string, now: number) => {
  const minutes = Math.floor((now - new Date(createdAt).getTime()) / 60_000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return countText(hours, "hour");
  const days = Math.floor(hours / 24);
  return days < 7 ? countText(days, "day") : getJoinedLabel(createdAt);
};

const toAdminActivity = (
  { id, kind, userName, subject, createdAt }: OverviewActivity,
  now: number,
): AdminActivity => {
  const name = userName ?? DELETED_USER_NAME;
  return {
    id,
    initials: getInitials(name),
    name,
    subject,
    time: getTimeAgo(createdAt, now),
    tileFamily: getCardTint(name),
    ...ADMIN_ACTIVITY_KINDS[kind],
  };
};

export const toAdminOverview = (
  overview: Overview,
  now: number,
): AdminOverview => ({
  stats: ADMIN_STAT_CARDS.map((card) => {
    const stat = overview[card.id];
    return {
      ...card,
      value:
        card.id === "sessionSeconds"
          ? getDurationLabel(stat.current)
          : stat.current.toLocaleString("en-US"),
      trend: getTrend(stat),
    };
  }),
  dailySaves: toChartData(overview.dailySaves),
  weeklyUploads: toChartData(overview.weeklyUploads),
  activity: overview.activity.map((item) => toAdminActivity(item, now)),
});
