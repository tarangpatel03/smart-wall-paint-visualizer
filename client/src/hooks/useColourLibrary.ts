import { useEffect, useRef, useState } from "react";

import {
  EMPTY_FILTERS,
  LIBRARY_COLOURS,
  LIBRARY_LOAD_MS,
  LIBRARY_MORE_MS,
  LIBRARY_PAGE_SIZE,
  LIBRARY_TOAST_MS,
} from "@/constants";
import type {
  ActiveFilter,
  FinishName,
  LibraryBrand,
  LibraryCategory,
  LibraryFamily,
  LibraryFilters,
  LibrarySort,
  LibraryTab,
} from "@/types";
import { getActiveFilters, queryColours, toggleValue } from "@/utils";

// Mock library state. Everything lives in the browser and is lost on reload.
export const useColourLibrary = () => {
  const [tab, setTab] = useState<LibraryTab>("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<LibrarySort>("name");
  const [filters, setFilters] = useState<LibraryFilters>(EMPTY_FILTERS);
  const [favouriteIds, setFavouriteIds] = useState<number[]>([]);
  const [visibleCount, setVisibleCount] = useState(LIBRARY_PAGE_SIZE);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number>(0);
  const moreTimerRef = useRef<number>(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), LIBRARY_LOAD_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(toastTimerRef.current);
      window.clearTimeout(moreTimerRef.current);
    },
    [],
  );

  const results = queryColours(LIBRARY_COLOURS, {
    tab,
    favouriteIds,
    search,
    filters,
    sort,
  });
  const visibleColours = results.slice(0, visibleCount);
  const activeFilters = getActiveFilters(filters);
  const selectedColour =
    LIBRARY_COLOURS.find((colour) => colour.id === selectedId) ?? null;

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
      LIBRARY_TOAST_MS,
    );
  };

  const toggleFavourite = (id: number) => {
    const colour = LIBRARY_COLOURS.find((item) => item.id === id);
    if (!colour) return;
    const isFavourite = favouriteIds.includes(id);
    setFavouriteIds((current) => toggleValue(current, id));
    showToast(
      isFavourite
        ? `${colour.name} removed from favourites`
        : `${colour.name} added to favourites`,
    );
  };

  const loadMore = () => {
    setIsLoadingMore(true);
    moreTimerRef.current = window.setTimeout(() => {
      setVisibleCount((current) => current + LIBRARY_PAGE_SIZE);
      setIsLoadingMore(false);
    }, LIBRARY_MORE_MS);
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
    tab,
    search,
    sort,
    filters,
    favouriteIds,
    isLoading,
    isLoadingMore,
    isFilterSheetOpen,
    toastMessage,
    results,
    visibleColours,
    remainingCount: results.length - visibleColours.length,
    activeFilters,
    selectedColour,
    hasQuery: search.trim() !== "" || activeFilters.length > 0,
    changeTab: (next: LibraryTab) => {
      setTab(next);
      resetPaging();
    },
    changeSearch: (next: string) => {
      setSearch(next);
      resetPaging();
    },
    setSort,
    setBrand: (brand: LibraryBrand | null) => updateFilters({ brand }),
    toggleCategory: (category: LibraryCategory) =>
      updateFilters({ categories: toggleValue(filters.categories, category) }),
    toggleFinish: (finish: FinishName) =>
      updateFilters({ finishes: toggleValue(filters.finishes, finish) }),
    toggleFamily: (family: LibraryFamily) =>
      updateFilters({ families: toggleValue(filters.families, family) }),
    removeFilter,
    clearFilters: () => updateFilters(EMPTY_FILTERS),
    clearAll: () => {
      setSearch("");
      updateFilters(EMPTY_FILTERS);
    },
    toggleFavourite,
    loadMore,
    selectColour: setSelectedId,
    openFilterSheet: () => setIsFilterSheetOpen(true),
    closeFilterSheet: () => setIsFilterSheetOpen(false),
    dismissToast: () => setToastMessage(null),
  };
};

export type LibraryController = ReturnType<typeof useColourLibrary>;
