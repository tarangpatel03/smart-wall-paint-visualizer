import { useState } from "react";

import { useAllPatterns } from "@/api";
import { EMPTY_ADMIN_PATTERN_FILTERS } from "@/constants";
import type { AdminPatternFilters } from "@/types";
import { filterAdminPatterns } from "@/utils";

export const useAdminPatterns = () => {
  const patternsQuery = useAllPatterns();
  const [filters, setFilters] = useState<AdminPatternFilters>(
    EMPTY_ADMIN_PATTERN_FILTERS,
  );
  const patterns = patternsQuery.data ?? [];

  return {
    isLoading: patternsQuery.isPending,
    // A failed background refresh keeps showing the list already loaded.
    isError: patternsQuery.isError && !patternsQuery.data,
    retry: () => void patternsQuery.refetch(),
    isEmpty: patternsQuery.data?.length === 0,
    total: patterns.length,
    visiblePatterns: filterAdminPatterns(patterns, filters),
    filters,
    updateFilters: (changes: Partial<AdminPatternFilters>) =>
      setFilters((current) => ({ ...current, ...changes })),
    clearFilters: () => setFilters(EMPTY_ADMIN_PATTERN_FILTERS),
  };
};
