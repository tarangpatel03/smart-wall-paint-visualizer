import { Toast } from '@/components/ui/Toast'
import { LIBRARY_DISCLAIMER } from '@/constants/library.constant'
import { useColourLibrary } from '@/hooks/useColourLibrary'
import { ActiveFilters } from '@/pages/ColourLibrary/components/ActiveFilters'
import { ColourDetail } from '@/pages/ColourLibrary/components/ColourDetail'
import { ColourGrid } from '@/pages/ColourLibrary/components/ColourGrid'
import { FilterPanel } from '@/pages/ColourLibrary/components/FilterPanel'
import { LibraryEmpty } from '@/pages/ColourLibrary/components/LibraryEmpty'
import { LibraryHero } from '@/pages/ColourLibrary/components/LibraryHero'
import { LibrarySkeleton } from '@/pages/ColourLibrary/components/LibrarySkeleton'
import { LibraryTabs } from '@/pages/ColourLibrary/components/LibraryTabs'
import { LibraryToolbar } from '@/pages/ColourLibrary/components/LibraryToolbar'
import { formatColourCount } from '@/utils/library.util'

const ColourLibrary = () => {
  const library = useColourLibrary()
  const filterCount = library.activeFilters.length
  const isFavouritesEmpty = library.tab === 'favourites' && library.favouriteIds.length === 0

  const filterProps = {
    filters: library.filters,
    filterCount,
    onBrandChange: library.setBrand,
    onToggleCategory: library.toggleCategory,
    onToggleFinish: library.toggleFinish,
    onToggleFamily: library.toggleFamily,
    onClear: library.clearFilters,
  }

  const renderResults = () => {
    if (library.isLoading) return <LibrarySkeleton />
    if (isFavouritesEmpty) return <LibraryEmpty kind="no-favourites" onAction={() => library.changeTab('all')} />
    if (library.results.length === 0) return <LibraryEmpty kind="no-results" onAction={library.clearAll} />
    return (
      <ColourGrid
        colours={library.visibleColours}
        favouriteIds={library.favouriteIds}
        remainingCount={library.remainingCount}
        isLoadingMore={library.isLoadingMore}
        onOpen={library.selectColour}
        onToggleFavourite={library.toggleFavourite}
        onLoadMore={library.loadMore}
      />
    )
  }

  return (
    <div className="page-container flex flex-col gap-6 pt-6 pb-16 md:pt-8 md:pb-[72px]">
      <LibraryHero />
      <LibraryTabs tab={library.tab} favouriteCount={library.favouriteIds.length} onChange={library.changeTab} />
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
            <ActiveFilters filters={library.activeFilters} onRemove={library.removeFilter} onClearAll={library.clearFilters} />
          )}
          {!library.isLoading && !isFavouritesEmpty && (
            <span aria-live="polite" className="text-body-sm text-ink-soft">
              {formatColourCount(library.visibleColours.length, library.results.length)}
            </span>
          )}
          {renderResults()}
        </div>
      </div>

      <p className="text-body-sm text-ink-muted">{LIBRARY_DISCLAIMER}</p>

      {library.isFilterSheetOpen && <FilterPanel variant="sheet" {...filterProps} onClose={library.closeFilterSheet} />}
      {library.selectedColour && (
        <ColourDetail
          colour={library.selectedColour}
          isFavourite={library.favouriteIds.includes(library.selectedColour.id)}
          onToggleFavourite={library.toggleFavourite}
          onClose={() => library.selectColour(null)}
        />
      )}
      {library.toastMessage && <Toast message={library.toastMessage} onDismiss={library.dismissToast} />}
    </div>
  )
}

export default ColourLibrary
