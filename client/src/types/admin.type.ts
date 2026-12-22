import type { LucideIcon } from "lucide-react";

import type { TagFamily } from "./tag.type";

export interface AdminNavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  end?: boolean;
}

export type AdminTrendDirection = "up" | "down";

export interface AdminStat {
  id: string;
  label: string;
  value: string;
  icon: LucideIcon;
  family: TagFamily;
  trend: string;
  trendDirection: AdminTrendDirection;
  trendFamily: TagFamily;
}

export interface AdminActivity {
  id: string;
  initials: string;
  name: string;
  action: string;
  subject?: string;
  time: string;
  kind: string;
  kindFamily: TagFamily;
  tileFamily: TagFamily;
}

export interface AdminChartData {
  values: number[];
  // One label per value, shown when hovering a point or bar.
  labels: string[];
  yLabels: string[];
  xLabels: string[];
  max: number;
}

export interface AdminOverview {
  stats: AdminStat[];
  dailySaves: AdminChartData;
  weeklyUploads: AdminChartData;
  activity: AdminActivity[];
}

export interface AdminChartProps {
  data: AdminChartData;
  label: string;
}
