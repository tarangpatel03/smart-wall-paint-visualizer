import { useState } from "react";

import { useUsers } from "@/api";
import { EMPTY_ADMIN_USER_FILTERS } from "@/constants";
import type { AdminUserFilters } from "@/types";
import { filterAdminUsers } from "@/utils";

export const useAdminUsers = () => {
  const usersQuery = useUsers();
  const [filters, setFilters] = useState<AdminUserFilters>(
    EMPTY_ADMIN_USER_FILTERS,
  );

  const users = usersQuery.data ?? [];

  return {
    isLoading: usersQuery.isPending,
    // A failed background refresh keeps showing the list already loaded.
    isError: usersQuery.isError && !usersQuery.data,
    retry: () => void usersQuery.refetch(),
    total: users.length,
    visibleUsers: filterAdminUsers(users, filters),
    filters,
    updateFilters: (changes: Partial<AdminUserFilters>) =>
      setFilters((current) => ({ ...current, ...changes })),
    clearFilters: () => setFilters(EMPTY_ADMIN_USER_FILTERS),
  };
};
