import { CloudOff, Search } from "lucide-react";

import {
  Button,
  ConfirmModal,
  EmptyState,
  Skeleton,
  SkeletonCard,
  SkeletonGroup,
  Toast,
} from "@/components/ui";
import { FOOTER_DISCLAIMER } from "@/constants";
import { useDashboard } from "@/hooks";
import {
  DashboardEmpty,
  DashboardHero,
  DESIGN_GRID_CLASSES,
  DesignGrid,
  DesignToolbar,
  FavouriteColours,
  RenameDesignModal,
} from "./components";

const Dashboard = () => {
  const dashboard = useDashboard();

  return (
    <div className="page-container flex flex-col gap-10 pt-8 pb-16 md:pt-12 md:pb-[72px]">
      <DashboardHero subline={dashboard.subline} />

      {dashboard.isEmpty && <DashboardEmpty />}

      {dashboard.isError && (
        <EmptyState
          icon={CloudOff}
          family="rose"
          title="Couldn't load your designs"
          description="Check your connection and try again."
        >
          <Button variant="outline" onClick={dashboard.retry}>
            Try again
          </Button>
        </EmptyState>
      )}

      {!dashboard.isEmpty && !dashboard.isError && (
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
          {dashboard.isLoading && (
            <SkeletonGroup
              label="Loading your designs"
              count={8}
              className={DESIGN_GRID_CLASSES}
            >
              <SkeletonCard
                hasStrip
                imageClassName="h-[148px]"
                lines={["w-[70%]", "w-[45%]"]}
              >
                <div className="mt-1.5 flex gap-1.5">
                  {[0, 1, 2].map((index) => (
                    <Skeleton
                      key={index}
                      rounded="full"
                      className="size-[22px]"
                    />
                  ))}
                </div>
              </SkeletonCard>
            </SkeletonGroup>
          )}
          {dashboard.isNoMatch && (
            <EmptyState
              icon={Search}
              family="sky"
              title="No designs found"
              description="Try a different name, or show all of your designs."
            >
              <Button variant="outline" onClick={dashboard.clearFilters}>
                Show all designs
              </Button>
            </EmptyState>
          )}
          {!dashboard.isLoading && !dashboard.isNoMatch && (
            <DesignGrid
              designs={dashboard.visibleDesigns}
              colours={dashboard.colours}
              menuDesignId={dashboard.menuDesignId}
              savingFavouriteId={dashboard.savingFavouriteId}
              onToggleFavourite={dashboard.toggleFavourite}
              onToggleMenu={dashboard.toggleMenu}
              onCloseMenu={dashboard.closeOverlays}
              onRename={dashboard.openRename}
              onDuplicate={dashboard.duplicateDesign}
              onDownload={(id) => void dashboard.downloadDesign(id)}
              onDelete={dashboard.openDelete}
            />
          )}
        </section>
      )}

      {!dashboard.isEmpty &&
        !dashboard.isError &&
        !dashboard.isLoading &&
        dashboard.favouriteColours && (
          <FavouriteColours colours={dashboard.favouriteColours} />
        )}

      <p className="text-caption text-ink-muted">{FOOTER_DISCLAIMER}</p>

      {dashboard.deleteDesign && (
        <ConfirmModal
          titleId="delete-design-title"
          title={`Delete “${dashboard.deleteDesign.name}”?`}
          description="This design and its colour choices will be removed. You can undo it for a few seconds after."
          cancelLabel="Keep it"
          confirmLabel="Delete design"
          onConfirm={dashboard.confirmDelete}
          onClose={dashboard.closeOverlays}
        />
      )}
      {dashboard.renameDesign && (
        <RenameDesignModal
          key={dashboard.renameDesign.id}
          title={dashboard.renameDesign.name}
          onSave={(title) =>
            dashboard.submitRename(dashboard.renameDesign!.id, title)
          }
          onClose={dashboard.closeOverlays}
          error={dashboard.renameError}
          isSaving={dashboard.isRenaming}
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
  );
};

export default Dashboard;
