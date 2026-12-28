import { Layers, Search } from "lucide-react";

import {
  AdminLoadError,
  AdminPageHeader,
  Button,
  EmptyState,
  SkeletonCard,
  SkeletonGroup,
} from "@/components/ui";
import { ADMIN_DESIGN_GRID_CLASS } from "@/constants";
import { useAdminDesigns } from "@/hooks";
import { DesignsGrid, DesignsToolbar, DesignViewModal } from "./components";

const AdminDesigns = () => {
  const {
    isLoading,
    isError,
    retry,
    isEmpty,
    total,
    filters,
    ownerOptions,
    visibleDesigns,
    viewedDesign,
    colours,
    updateFilters,
    clearFilters,
    openDesign,
    closeDesign,
  } = useAdminDesigns();

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title="Saved designs"
        description="Every design saved by every user."
      />
      {!isEmpty && !isError && (
        <DesignsToolbar
          filters={filters}
          ownerOptions={ownerOptions}
          onChange={updateFilters}
        />
      )}
      {isLoading ? (
        <SkeletonGroup
          label="Loading designs"
          count={8}
          className={ADMIN_DESIGN_GRID_CLASS}
        >
          <SkeletonCard
            hasStrip
            imageClassName="h-[148px]"
            lines={["w-[70%]", "w-[50%]"]}
          />
        </SkeletonGroup>
      ) : isError ? (
        <AdminLoadError title="We couldn’t load the designs" onRetry={retry} />
      ) : isEmpty ? (
        <EmptyState
          icon={Layers}
          family="peach"
          title="No saved designs yet"
          description="Designs people save will show up here."
        />
      ) : visibleDesigns.length === 0 ? (
        <EmptyState
          icon={Search}
          family="sky"
          title="No designs found"
          description="Try a different name or owner, or show all designs."
        >
          <Button variant="outline" onClick={clearFilters}>
            Show all designs
          </Button>
        </EmptyState>
      ) : (
        <>
          <DesignsGrid
            designs={visibleDesigns}
            colours={colours}
            onView={openDesign}
          />
          <p aria-live="polite" className="text-body-sm text-ink-muted">
            Showing {visibleDesigns.length} of {total} designs
          </p>
        </>
      )}
      {viewedDesign && (
        <DesignViewModal
          design={viewedDesign}
          colours={colours}
          onClose={closeDesign}
        />
      )}
    </div>
  );
};

export default AdminDesigns;
