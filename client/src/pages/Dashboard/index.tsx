import { Toast } from '@/components/ui/Toast'
import { FOOTER_DISCLAIMER } from '@/constants/app.constant'
import { useDashboard } from '@/hooks/useDashboard'
import { DashboardEmpty } from '@/pages/Dashboard/components/DashboardEmpty'
import { DashboardHero } from '@/pages/Dashboard/components/DashboardHero'
import { DashboardNoResults } from '@/pages/Dashboard/components/DashboardNoResults'
import { DeleteDesignModal } from '@/pages/Dashboard/components/DeleteDesignModal'
import { DesignGrid } from '@/pages/Dashboard/components/DesignGrid'
import { DesignSkeleton } from '@/pages/Dashboard/components/DesignSkeleton'
import { DesignToolbar } from '@/pages/Dashboard/components/DesignToolbar'
import { FavouriteColours } from '@/pages/Dashboard/components/FavouriteColours'
import { RenameDesignModal } from '@/pages/Dashboard/components/RenameDesignModal'

const Dashboard = () => {
  const dashboard = useDashboard()

  return (
    <div className="page-container flex flex-col gap-10 pt-8 pb-16 md:pt-12 md:pb-[72px]">
      <DashboardHero subline={dashboard.subline} />

      {dashboard.isEmpty && <DashboardEmpty />}

      {!dashboard.isEmpty && (
        <section className="flex flex-col gap-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-h4">Saved designs</h2>
            <span aria-live="polite" className="text-body-sm text-ink-muted">
              {dashboard.countText}
            </span>
          </div>
          <DesignToolbar
            query={dashboard.query}
            sort={dashboard.sort}
            favouritesOnly={dashboard.favouritesOnly}
            disabled={dashboard.isLoading}
            onQueryChange={dashboard.setQuery}
            onSortChange={dashboard.setSort}
            onToggleFavourites={dashboard.toggleFavouritesOnly}
          />
          {dashboard.isLoading && <DesignSkeleton />}
          {dashboard.isNoMatch && <DashboardNoResults onClearFilters={dashboard.clearFilters} />}
          {!dashboard.isLoading && !dashboard.isNoMatch && (
            <DesignGrid
              designs={dashboard.visibleDesigns}
              menuDesignId={dashboard.menuDesignId}
              onToggleFavourite={dashboard.toggleFavourite}
              onToggleMenu={dashboard.toggleMenu}
              onCloseMenu={dashboard.closeOverlays}
              onRename={dashboard.openRename}
              onDuplicate={dashboard.duplicateDesign}
              onDownload={dashboard.downloadDesign}
              onDelete={dashboard.openDelete}
            />
          )}
        </section>
      )}

      {!dashboard.isEmpty && !dashboard.isLoading && <FavouriteColours />}

      <p className="text-caption text-ink-muted">{FOOTER_DISCLAIMER}</p>

      {dashboard.deleteDesign && (
        <DeleteDesignModal
          title={dashboard.deleteDesign.title}
          onConfirm={dashboard.confirmDelete}
          onClose={dashboard.closeOverlays}
        />
      )}
      {dashboard.renameDesign && (
        <RenameDesignModal
          key={dashboard.renameDesign.id}
          title={dashboard.renameDesign.title}
          onSave={(title) => dashboard.submitRename(dashboard.renameDesign!.id, title)}
          onClose={dashboard.closeOverlays}
        />
      )}
      {dashboard.toast && (
        <Toast
          message={dashboard.toast.message}
          onUndo={dashboard.toast.canUndo ? dashboard.undoDelete : undefined}
          onDismiss={dashboard.dismissToast}
        />
      )}
    </div>
  )
}

export default Dashboard
