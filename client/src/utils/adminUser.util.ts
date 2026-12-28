import type { AdminUser } from "@shared";

import { ADMIN_USER_ROLE_LABELS, ALL_ROLES } from "@/constants";
import type { AdminUserFilters } from "@/types";

export const filterAdminUsers = (
  users: AdminUser[],
  filters: AdminUserFilters,
) => {
  const query = filters.query.trim().toLowerCase();

  return users.filter((user) => {
    const matchesQuery =
      !query || `${user.name} ${user.email}`.toLowerCase().includes(query);
    const matchesRole =
      filters.role === ALL_ROLES ||
      ADMIN_USER_ROLE_LABELS[user.role] === filters.role;

    return matchesQuery && matchesRole;
  });
};

// "Jan 12, 2026"
export const getJoinedLabel = (createdAt: string) =>
  new Date(createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
