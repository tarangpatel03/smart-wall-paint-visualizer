import { useEffect, useState } from "react";

import {
  ADMIN_USERS,
  ADMIN_USERS_LOAD_MS,
  EMPTY_ADMIN_USER_FILTERS,
} from "@/constants";
import type { AdminUserFilters } from "@/types";
import { filterAdminUsers } from "@/utils";

// Simulates a first load of the user list. Replace with an API call in Phase 7.
export const useAdminUsers = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState<AdminUserFilters>(
    EMPTY_ADMIN_USER_FILTERS,
  );

  useEffect(() => {
    const timer = window.setTimeout(
      () => setIsLoading(false),
      ADMIN_USERS_LOAD_MS,
    );
    return () => window.clearTimeout(timer);
  }, []);

  return {
    isLoading,
    filters,
    visibleUsers: filterAdminUsers(ADMIN_USERS, filters),
    updateFilters: (changes: Partial<AdminUserFilters>) =>
      setFilters((current) => ({ ...current, ...changes })),
    clearFilters: () => setFilters(EMPTY_ADMIN_USER_FILTERS),
  };
};
