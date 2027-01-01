import type { ActivityKind } from "@shared";
import {
  Bookmark,
  Clock,
  House,
  Image,
  Layers,
  LayoutGrid,
  Palette,
  Shapes,
  SlidersHorizontal,
  Users,
} from "lucide-react";

import { ROUTE_PATHS } from "./navigation.constant";
import type {
  AdminActivityKind,
  AdminNavItem,
  AdminStatCard,
  AdminTrendDirection,
  TagFamily,
} from "@/types";

export const ADMIN_ROLE_LABEL = "Admin";

export const ADMIN_NAV_LINKS: AdminNavItem[] = [
  { label: "Overview", to: ROUTE_PATHS.admin, icon: LayoutGrid, end: true },
  { label: "Colours", to: ROUTE_PATHS.adminColours, icon: Palette },
  { label: "Patterns", to: ROUTE_PATHS.adminPatterns, icon: Shapes },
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

export const ADMIN_STATS_NO_COMPARISON = "Nothing to compare yet";

export const ADMIN_STAT_CARDS: AdminStatCard[] = [
  { id: "uploads", label: "Images uploaded", icon: Image, family: "sky" },
  { id: "saves", label: "Designs saved", icon: Bookmark, family: "peach" },
  { id: "activeUsers", label: "Active users", icon: Users, family: "aqua" },
  {
    id: "sessionSeconds",
    label: "Avg. session time",
    icon: Clock,
    family: "butter",
  },
];

export const ADMIN_TREND_FAMILIES: Record<AdminTrendDirection, TagFamily> = {
  up: "aqua",
  down: "rose",
  same: "oat",
};

export const ADMIN_ACTIVITY_KINDS: Record<ActivityKind, AdminActivityKind> = {
  upload: {
    action: "uploaded a photo for",
    kind: "Upload",
    kindFamily: "sky",
  },
  save: { action: "saved", kind: "Saved", kindFamily: "aqua" },
  join: { action: "joined", kind: "New user", kindFamily: "peach" },
};

export const DELETED_USER_NAME = "Deleted user";
