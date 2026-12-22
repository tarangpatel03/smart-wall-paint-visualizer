import { useEffect, useState } from "react";

import {
  ADMIN_DESIGNS,
  ADMIN_DESIGNS_LOAD_MS,
  EMPTY_ADMIN_DESIGN_FILTERS,
} from "@/constants";
import type { AdminDesignFilters } from "@/types";
import { filterAndSortAdminDesigns } from "@/utils";

// Simulates a first load of the saved designs. Replace with an API call in Phase 7.
export const useAdminDesigns = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState<AdminDesignFilters>(
    EMPTY_ADMIN_DESIGN_FILTERS,
  );
  const [viewId, setViewId] = useState<number | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(
      () => setIsLoading(false),
      ADMIN_DESIGNS_LOAD_MS,
    );
    return () => window.clearTimeout(timer);
  }, []);

  return {
    isLoading,
    filters,
    visibleDesigns: filterAndSortAdminDesigns(ADMIN_DESIGNS, filters),
    viewedDesign: ADMIN_DESIGNS.find((design) => design.id === viewId) ?? null,
    updateFilters: (changes: Partial<AdminDesignFilters>) =>
      setFilters((current) => ({ ...current, ...changes })),
    // Keeps the chosen sort, only the search and owner are cleared.
    clearFilters: () =>
      setFilters((current) => ({
        ...EMPTY_ADMIN_DESIGN_FILTERS,
        sort: current.sort,
      })),
    openDesign: setViewId,
    closeDesign: () => setViewId(null),
  };
};
