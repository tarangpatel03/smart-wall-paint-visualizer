import { useState } from "react";

import { useAllColours, useAllDesigns } from "@/api";
import { EMPTY_ADMIN_DESIGN_FILTERS } from "@/constants";
import type { AdminDesignFilters } from "@/types";
import { filterAndSortAdminDesigns, getOwnerOptions } from "@/utils";

export const useAdminDesigns = () => {
  const designsQuery = useAllDesigns();
  const coloursQuery = useAllColours();
  const [filters, setFilters] = useState<AdminDesignFilters>(
    EMPTY_ADMIN_DESIGN_FILTERS,
  );
  const [viewId, setViewId] = useState<string | null>(null);

  const designs = designsQuery.data ?? [];

  return {
    isLoading: designsQuery.isPending,
    // A failed background refresh keeps showing the list already loaded.
    isError: designsQuery.isError && !designsQuery.data,
    retry: () => {
      void designsQuery.refetch();
      if (coloursQuery.isError) void coloursQuery.refetch();
    },
    isEmpty: designsQuery.data?.length === 0,
    total: designs.length,
    visibleDesigns: filterAndSortAdminDesigns(designs, filters),
    viewedDesign: designs.find((design) => design.id === viewId) ?? null,
    // Empty while colours load or fail: designs then show without them.
    colours: coloursQuery.data ?? [],
    ownerOptions: getOwnerOptions(designs),
    filters,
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
