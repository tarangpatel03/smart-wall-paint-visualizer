export type ActivityKind = "upload" | "save" | "join";

// The last 30 days and the 30 days before them.
export interface OverviewStat {
  current: number;
  previous: number;
}

export interface OverviewPoint {
  // First day of the period, like "2026-12-28" (UTC).
  date: string;
  count: number;
}

export interface OverviewActivity {
  id: string;
  kind: ActivityKind;
  // Null when the account is gone.
  userName: string | null;
  // The project's name at that moment. Empty for "join".
  subject: string;
  // ISO date.
  createdAt: string;
}

export interface Overview {
  uploads: OverviewStat;
  saves: OverviewStat;
  activeUsers: OverviewStat;
  // Average session length in seconds.
  sessionSeconds: OverviewStat;
  dailySaves: OverviewPoint[];
  weeklyUploads: OverviewPoint[];
  // Newest first.
  activity: OverviewActivity[];
}
