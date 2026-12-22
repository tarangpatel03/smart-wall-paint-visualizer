import { Search } from "lucide-react";

import {
  AdminPageHeader,
  Button,
  EmptyState,
  SkeletonCard,
  SkeletonGroup,
} from "@/components/ui";
import { ADMIN_DESIGN_GRID_CLASS, ADMIN_DESIGNS_TOTAL } from "@/constants";
import { useAdminDesigns } from "@/hooks";
import { DesignsGrid, DesignsToolbar, DesignViewModal } from "./components";

const AdminDesigns = () => {
  const {
    isLoading,
    filters,
    visibleDesigns,
    viewedDesign,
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
      <DesignsToolbar filters={filters} onChange={updateFilters} />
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
          <DesignsGrid designs={visibleDesigns} onView={openDesign} />
          <p aria-live="polite" className="text-body-sm text-ink-muted">
            Showing {visibleDesigns.length} of {ADMIN_DESIGNS_TOTAL} designs
          </p>
        </>
      )}
      {viewedDesign && (
        <DesignViewModal design={viewedDesign} onClose={closeDesign} />
      )}
    </div>
  );
};

export default AdminDesigns;
