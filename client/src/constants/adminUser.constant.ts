import type {
  AdminUser,
  AdminUserFilters,
  AdminUserRole,
  AdminUserRoleFilter,
  TagFamily,
} from "@/types";

export const ADMIN_USERS_LOAD_MS = 900;
export const ADMIN_USERS_TOTAL = 341;

export const ALL_ROLES: AdminUserRoleFilter = "All roles";

export const ADMIN_USER_ROLE_FILTERS: AdminUserRoleFilter[] = [
  ALL_ROLES,
  "Admin",
  "User",
];

export const ADMIN_USER_ROLE_FAMILY: Record<AdminUserRole, TagFamily> = {
  Admin: "lilac",
  User: "oat",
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

export const ADMIN_USERS: AdminUser[] = [
  {
    id: 1,
    name: "Anna Lopez",
    email: "anna@example.com",
    role: "Admin",
    joined: "Jan 12, 2026",
    projects: 14,
  },
  {
    id: 2,
    name: "Maya Chen",
    email: "maya.chen@example.com",
    role: "User",
    joined: "Feb 3, 2026",
    projects: 9,
  },
  {
    id: 3,
    name: "Liam Walker",
    email: "liam.walker@example.com",
    role: "User",
    joined: "Feb 19, 2026",
    projects: 6,
  },
  {
    id: 4,
    name: "Priya Nair",
    email: "priya.nair@example.com",
    role: "User",
    joined: "Mar 8, 2026",
    projects: 11,
  },
  {
    id: 5,
    name: "Tomás Rivera",
    email: "tomas.r@example.com",
    role: "User",
    joined: "Apr 22, 2026",
    projects: 3,
  },
  {
    id: 6,
    name: "Sofia Rossi",
    email: "sofia.rossi@example.com",
    role: "User",
    joined: "May 5, 2026",
    projects: 7,
  },
  {
    id: 7,
    name: "Noah Kim",
    email: "noah.kim@example.com",
    role: "User",
    joined: "Nov 30, 2026",
    projects: 1,
  },
  {
    id: 8,
    name: "Grace Okafor",
    email: "grace.okafor@example.com",
    role: "Admin",
    joined: "Dec 2, 2026",
    projects: 4,
  },
];
