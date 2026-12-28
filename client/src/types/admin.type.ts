import type { Overview } from "@shared";
import type { LucideIcon } from "lucide-react";

import type { TagFamily } from "./tag.type";

export interface AdminNavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  end?: boolean;
}

export type AdminTrendDirection = "up" | "down" | "same";

export interface AdminTrend {
  text: string;
  direction: AdminTrendDirection;
}

export interface AdminStatCard {
  id: keyof Pick<
    Overview,
    "uploads" | "saves" | "activeUsers" | "sessionSeconds"
  >;
  label: string;
  icon: LucideIcon;
  family: TagFamily;
}

export interface AdminStat extends AdminStatCard {
  value: string;
  // Null when there is nothing to compare with.
  trend: AdminTrend | null;
}

// How each kind of activity reads in the list.
export interface AdminActivityKind {
  action: string;
  kind: string;
  kindFamily: TagFamily;
}

export interface AdminActivity extends AdminActivityKind {
  id: string;
  initials: string;
  name: string;
  // Empty when someone joined.
  subject: string;
  time: string;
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
