import {
  Bookmark,
  Clock,
  House,
  Image,
  Layers,
  LayoutGrid,
  Palette,
  SlidersHorizontal,
  Users,
} from "lucide-react";

import { ROUTE_PATHS } from "./navigation.constant";
import type { AdminNavItem, AdminOverview } from "@/types";
import { buildDateLabels } from "@/utils";

export const ADMIN_ROLE_LABEL = "Admin";
export const ADMIN_LOAD_DELAY_MS = 900;

export const ADMIN_NAV_LINKS: AdminNavItem[] = [
  { label: "Overview", to: ROUTE_PATHS.admin, icon: LayoutGrid, end: true },
  { label: "Colours", to: ROUTE_PATHS.adminColours, icon: Palette },
  { label: "Users", to: ROUTE_PATHS.adminUsers, icon: Users },
  { label: "Saved designs", to: ROUTE_PATHS.adminDesigns, icon: Layers },
  { label: "Settings", to: ROUTE_PATHS.adminSettings, icon: SlidersHorizontal },
];

export const ADMIN_BACK_LINK = {
  label: "Back to app",
  to: ROUTE_PATHS.dashboard,
  icon: House,
};

export const ADMIN_STATS_COMPARISON = "vs previous 30 days";

export const ADMIN_OVERVIEW: AdminOverview = {
  stats: [
    {
      id: "uploads",
      label: "Images uploaded",
      value: "1,284",
      icon: Image,
      family: "sky",
      trend: "12%",
      trendDirection: "up",
      trendFamily: "aqua",
    },
    {
      id: "saves",
      label: "Designs saved",
      value: "862",
      icon: Bookmark,
      family: "peach",
      trend: "8%",
      trendDirection: "up",
      trendFamily: "aqua",
    },
    {
      id: "users",
      label: "Active users",
      value: "341",
      icon: Users,
      family: "aqua",
      trend: "5%",
      trendDirection: "up",
      trendFamily: "sky",
    },
    {
      id: "session",
      label: "Avg. session time",
      value: "8m 42s",
      icon: Clock,
      family: "butter",
      trend: "3%",
      trendDirection: "down",
      trendFamily: "rose",
    },
  ],
  dailySaves: {
    values: [
      22, 28, 24, 31, 27, 35, 30, 38, 34, 29, 36, 42, 38, 45, 40, 37, 44, 48,
      43, 50, 46, 41, 49, 53, 47, 52, 56, 50, 55, 58,
    ],
    labels: buildDateLabels(new Date(2026, 10, 19), 30, 1),
    yLabels: ["60", "40", "20", "0"],
    xLabels: ["Nov 19", "Nov 30", "Dec 9", "Dec 18"],
    max: 60,
  },
  weeklyUploads: {
    values: [35, 47, 40, 55, 52, 64, 60, 75, 67, 87],
    labels: buildDateLabels(new Date(2026, 9, 12), 10, 7),
    yLabels: ["100", "60", "30", "0"],
    xLabels: ["Oct 12", "Nov 16", "Dec 14"],
    max: 100,
  },
  activity: [
    {
      id: "a1",
      initials: "MC",
      name: "Maya Chen",
      action: "saved",
      subject: "Living room refresh",
      time: "2 min ago",
      kind: "Saved",
      kindFamily: "aqua",
      tileFamily: "sky",
    },
    {
      id: "a2",
      initials: "LW",
      name: "Liam Walker",
      action: "uploaded a photo for",
      subject: "Bedroom calm",
      time: "18 min ago",
      kind: "Upload",
      kindFamily: "sky",
      tileFamily: "lilac",
    },
    {
      id: "a3",
      initials: "PN",
      name: "Priya Nair",
      action: "saved",
      subject: "Kitchen glow",
      time: "1 hour ago",
      kind: "Saved",
      kindFamily: "aqua",
      tileFamily: "butter",
    },
    {
      id: "a4",
      initials: "NK",
      name: "Noah Kim",
      action: "joined",
      time: "3 hours ago",
      kind: "New user",
      kindFamily: "peach",
      tileFamily: "rose",
    },
    {
      id: "a5",
      initials: "SR",
      name: "Sofia Rossi",
      action: "uploaded a photo for",
      subject: "Nursery",
      time: "5 hours ago",
      kind: "Upload",
      kindFamily: "sky",
      tileFamily: "eucalyptus",
    },
    {
      id: "a6",
      initials: "GO",
      name: "Grace Okafor",
      action: "saved",
      subject: "Dining room",
      time: "Yesterday",
      kind: "Saved",
      kindFamily: "aqua",
      tileFamily: "oat",
    },
  ],
};
