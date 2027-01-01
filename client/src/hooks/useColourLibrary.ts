import { useEffect, useRef, useState } from "react";

import type { ColourBrand, ColourCategory, ColourFamily } from "@shared";

import {
  useAuth,
  useColours,
  useSavingFavouriteIds,
  useToggleFavouriteColour,
} from "@/api";
import {
  EMPTY_FILTERS,
  LIBRARY_PAGE_SIZE,
  TOAST_DURATION_MS,
} from "@/constants";
import type {
  ActiveFilter,
  FinishName,
  LibraryFilters,
  LibrarySort,
  LibraryTab,
} from "@/types";
import { getActiveFilters, queryColours, toggleValue } from "@/utils";
import { usePatternLibrary } from "./usePatternLibrary";

// Colours come from the API; favourites live on the signed-in user.
export const useColourLibrary = () => {
  const coloursQuery = useColours();
  const { user } = useAuth();
  const toggleFavouriteMutation = useToggleFavouriteColour();
  const savingFavouriteIds = useSavingFavouriteIds();
  const [tab, setTab] = useState<LibraryTab>("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<LibrarySort>("name");
  const [filters, setFilters] = useState<LibraryFilters>(EMPTY_FILTERS);
  const [visibleCount, setVisibleCount] = useState(LIBRARY_PAGE_SIZE);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number>(0);

  useEffect(() => () => window.clearTimeout(toastTimerRef.current), []);

  // The API also sends hidden colours the user's designs still use.
  const activeColours = coloursQuery.data?.filter(
    (colour) => colour.status === "Active",
  );
  const colours = activeColours ?? [];
  const favouriteIds = (user?.favouriteColourIds ?? []).filter(
    (id) => !activeColours || activeColours.some((colour) => colour.id === id),
  );
  const results = queryColours(colours, {
    tab,
    favouriteIds,
    search,
    filters,
    sort,
  });
  const visibleColours = results.slice(0, visibleCount);
  const activeFilters = getActiveFilters(filters);
  const selectedColour =
    colours.find((colour) => colour.id === selectedId) ?? null;

  const resetPaging = () => setVisibleCount(LIBRARY_PAGE_SIZE);

  const updateFilters = (changes: Partial<LibraryFilters>) => {
    setFilters((current) => ({ ...current, ...changes }));
    resetPaging();
  };

  const showToast = (message: string) => {
    window.clearTimeout(toastTimerRef.current);
    setToastMessage(message);
    toastTimerRef.current = window.setTimeout(
      () => setToastMessage(null),
      TOAST_DURATION_MS,
    );
  };

  const patterns = usePatternLibrary(search, showToast);

  const toggleFavourite = (id: string) => {
    const colour = colours.find((item) => item.id === id);
    if (!colour) return;
    const isFavourite = favouriteIds.includes(id);
    toggleFavouriteMutation.mutate(
      { id, isFavourite },
      {
        onSuccess: () =>
          showToast(
            isFavourite
              ? `${colour.name} removed from favourites`
              : `${colour.name} added to favourites`,
          ),
        onError: () => showToast("Couldn't update favourites. Try again."),
      },
    );
  };

  const removeFilter = ({ group, value }: ActiveFilter) => {
    if (group === "brand") updateFilters({ brand: null });
    if (group === "category")
      updateFilters({
        categories: filters.categories.filter((item) => item !== value),
      });
    if (group === "finish")
      updateFilters({
        finishes: filters.finishes.filter((item) => item !== value),
      });
    if (group === "family")
      updateFilters({
        families: filters.families.filter((item) => item !== value),
      });
  };

  return {
    patterns,
    tab,
    search,
    sort,
    filters,
    favouriteIds,
    savingFavouriteIds,
    isLoading: coloursQuery.isLoading,
    isError: coloursQuery.isError,
    isFilterSheetOpen,
    toastMessage,
    results,
    visibleColours,
    remainingCount: results.length - visibleColours.length,
    activeFilters,
    selectedColour,
    hasQuery: search.trim() !== "" || activeFilters.length > 0,
    retry: () => coloursQuery.refetch(),
    changeTab: (next: LibraryTab) => {
      setTab(next);
      resetPaging();
    },
    changeSearch: (next: string) => {
      setSearch(next);
      resetPaging();
    },
    setSort,
    setBrand: (brand: ColourBrand | null) => updateFilters({ brand }),
    toggleCategory: (category: ColourCategory) =>
      updateFilters({ categories: toggleValue(filters.categories, category) }),
    toggleFinish: (finish: FinishName) =>
      updateFilters({ finishes: toggleValue(filters.finishes, finish) }),
    toggleFamily: (family: ColourFamily) =>
      updateFilters({ families: toggleValue(filters.families, family) }),
    removeFilter,
    clearFilters: () => updateFilters(EMPTY_FILTERS),
    clearAll: () => {
      setSearch("");
      updateFilters(EMPTY_FILTERS);
    },
    toggleFavourite,
    loadMore: () => setVisibleCount((current) => current + LIBRARY_PAGE_SIZE),
    selectColour: setSelectedId,
    openFilterSheet: () => setIsFilterSheetOpen(true),
    closeFilterSheet: () => setIsFilterSheetOpen(false),
    dismissToast: () => setToastMessage(null),
  };
};

export type LibraryController = ReturnType<typeof useColourLibrary>;
