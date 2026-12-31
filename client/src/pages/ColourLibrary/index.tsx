import { CloudOff, Heart, Search } from "lucide-react";

import {
  Button,
  EmptyState,
  SkeletonCard,
  SkeletonGroup,
  Toast,
} from "@/components/ui";
import { LIBRARY_DISCLAIMER } from "@/constants";
import { useColourLibrary } from "@/hooks";
import {
  ActiveFilters,
  ColourDetail,
  COLOUR_GRID_CLASSES,
  ColourGrid,
  FilterPanel,
  LibraryHero,
  LibraryTabs,
  LibraryToolbar,
} from "./components";
import { formatColourCount } from "@/utils";

const ColourLibrary = () => {
  const library = useColourLibrary();
  const filterCount = library.activeFilters.length;
  const isFavouritesEmpty =
    library.tab === "favourites" && library.favouriteIds.length === 0;

  const filterProps = {
    filters: library.filters,
    filterCount,
    onBrandChange: library.setBrand,
    onToggleCategory: library.toggleCategory,
    onToggleFinish: library.toggleFinish,
    onToggleFamily: library.toggleFamily,
    onClear: library.clearFilters,
  };

  const renderResults = () => {
    if (library.isLoading)
      return (
        <SkeletonGroup
          label="Loading colours"
          count={8}
          className={COLOUR_GRID_CLASSES}
        >
          <SkeletonCard
            imageClassName="h-[120px]"
            lines={["w-[65%]", "w-[85%]", "w-[45%]"]}
          />
        </SkeletonGroup>
      );
    if (library.isError)
      return (
        <EmptyState
          icon={CloudOff}
          family="rose"
          title="Couldn't load colours"
          description="Check your connection and try again."
        >
          <Button variant="outline" onClick={library.retry}>
            Try again
          </Button>
        </EmptyState>
      );
    if (isFavouritesEmpty)
      return (
        <EmptyState
          icon={Heart}
          family="rose"
          title="No favourites yet"
          description="Tap the heart on any colour to keep it here. Your favourites are easy to find when you start a project."
        >
          <Button variant="outline" onClick={() => library.changeTab("all")}>
            Browse all colours
          </Button>
        </EmptyState>
      );
    if (library.results.length === 0)
      return (
        <EmptyState
          icon={Search}
          family="sky"
          title="No colours found"
          description="Try a different name or code, or clear the filters to see every colour."
        >
          <Button variant="outline" onClick={library.clearAll}>
            Clear all filters
          </Button>
        </EmptyState>
      );
    return (
      <ColourGrid
        colours={library.visibleColours}
        favouriteIds={library.favouriteIds}
        savingFavouriteIds={library.savingFavouriteIds}
        remainingCount={library.remainingCount}
        onOpen={library.selectColour}
        onToggleFavourite={library.toggleFavourite}
        onLoadMore={library.loadMore}
      />
    );
  };

  return (
    <div className="page-container flex flex-col gap-6 pt-6 pb-16 md:pt-8 md:pb-[72px]">
      <LibraryHero />
      <LibraryTabs
        tab={library.tab}
        favouriteCount={library.favouriteIds.length}
        onChange={library.changeTab}
      />
      <LibraryToolbar
        search={library.search}
        sort={library.sort}
        filterCount={filterCount}
        disabled={library.isLoading}
        onSearchChange={library.changeSearch}
        onSortChange={library.setSort}
        onOpenFilters={library.openFilterSheet}
      />

      <div className="grid items-start gap-6 lg:grid-cols-[280px_1fr]">
        <FilterPanel variant="sidebar" {...filterProps} />
        <div className="flex min-w-0 flex-col gap-4">
          {filterCount > 0 && (
            <ActiveFilters
              filters={library.activeFilters}
              onRemove={library.removeFilter}
              onClearAll={library.clearFilters}
            />
          )}
          {!library.isLoading && !library.isError && !isFavouritesEmpty && (
            <span aria-live="polite" className="text-body-sm text-ink-soft">
              {formatColourCount(
                library.visibleColours.length,
                library.results.length,
              )}
            </span>
          )}
          {renderResults()}
        </div>
      </div>

      <p className="text-body-sm text-ink-muted">{LIBRARY_DISCLAIMER}</p>

      {library.isFilterSheetOpen && (
        <FilterPanel
          variant="sheet"
          {...filterProps}
          onClose={library.closeFilterSheet}
        />
      )}
      {library.selectedColour && (
        <ColourDetail
          colour={library.selectedColour}
          isFavourite={library.favouriteIds.includes(library.selectedColour.id)}
          isSaving={library.savingFavouriteIds.includes(
            library.selectedColour.id,
          )}
          onToggleFavourite={library.toggleFavourite}
          onClose={() => library.selectColour(null)}
        />
      )}
      {library.toastMessage && (
        <Toast
          message={library.toastMessage}
          onDismiss={library.dismissToast}
        />
      )}
    </div>
  );
};

export default ColourLibrary;
