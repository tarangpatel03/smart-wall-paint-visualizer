import type { UserRole } from "@shared";

import type {
  AdminUserFilters,
  AdminUserRole,
  AdminUserRoleFilter,
  TagFamily,
} from "@/types";

export const ALL_ROLES: AdminUserRoleFilter = "All roles";

export const ADMIN_USER_ROLE_FILTERS: AdminUserRoleFilter[] = [
  ALL_ROLES,
  "Admin",
  "User",
];

export const ADMIN_USER_ROLE_LABELS: Record<UserRole, AdminUserRole> = {
  admin: "Admin",
  user: "User",
};

export const ADMIN_USER_ROLE_FAMILY: Record<UserRole, TagFamily> = {
  admin: "lilac",
  user: "oat",
};

export const EMPTY_ADMIN_USER_FILTERS: AdminUserFilters = {
  query: "",
  role: ALL_ROLES,
};

// Avatar tints cycle through these in row order.
export const ADMIN_USER_TINTS: TagFamily[] = [
  "peach",
  "sky",
  "rose",
  "aqua",
  "butter",
  "lilac",
  "eucalyptus",
  "oat",
];

// Table columns from large screens up. The projects column only shows from xl.
export const ADMIN_USER_GRID_CLASS =
  "lg:grid lg:grid-cols-[minmax(140px,2fr)_minmax(150px,2fr)_90px_112px] lg:items-center lg:gap-4 xl:grid-cols-[minmax(180px,2fr)_minmax(180px,2.2fr)_96px_120px_90px]";
