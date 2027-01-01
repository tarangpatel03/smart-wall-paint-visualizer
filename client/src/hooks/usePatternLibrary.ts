import { useState } from "react";

import {
  useAuth,
  usePatterns,
  useSavingFavouritePatternIds,
  useToggleFavouritePattern,
} from "@/api";
import { PATTERN_STYLE_ALL } from "@/constants";
import { filterPatterns } from "@/utils";

// Patterns of the Colour Library. `favouritesSearch` is the search of the favourites tab.
export const usePatternLibrary = (
  favouritesSearch: string,
  showToast: (message: string) => void,
) => {
  const patternsQuery = usePatterns();
  const { user } = useAuth();
  const toggleFavouriteMutation = useToggleFavouritePattern();
  const savingIds = useSavingFavouritePatternIds();
  const [search, setSearch] = useState("");
  const [style, setStyle] = useState<string>(PATTERN_STYLE_ALL);

  const all = patternsQuery.data ?? [];
  const favouriteIds = user?.favouritePatternIds ?? [];
  const favourites = filterPatterns(all, {
    style: PATTERN_STYLE_ALL,
    list: "favourites",
    favouriteIds,
  });

  const toggleFavourite = (id: string) => {
    const pattern = all.find((item) => item.id === id);
    if (!pattern) return;
    const isFavourite = favouriteIds.includes(id);
    toggleFavouriteMutation.mutate(
      { id, isFavourite },
      {
        onSuccess: () =>
          showToast(
            isFavourite
              ? `${pattern.name} removed from favourites`
              : `${pattern.name} added to favourites`,
          ),
        onError: () => showToast("Couldn't update favourites. Try again."),
      },
    );
  };

  return {
    search,
    style,
    results: filterPatterns(all, {
      style,
      search,
      list: "all",
      favouriteIds,
    }),
    favouriteResults: filterPatterns(favourites, {
      style: PATTERN_STYLE_ALL,
      search: favouritesSearch,
      list: "all",
      favouriteIds,
    }),
    // Hidden patterns are not counted.
    favouriteCount: favourites.length,
    favouriteIds,
    savingIds,
    isLoading: patternsQuery.isPending,
    isError: patternsQuery.isLoadingError,
    retry: () => void patternsQuery.refetch(),
    setSearch,
    setStyle,
    clearFilters: () => {
      setSearch("");
      setStyle(PATTERN_STYLE_ALL);
    },
    toggleFavourite,
  };
};
