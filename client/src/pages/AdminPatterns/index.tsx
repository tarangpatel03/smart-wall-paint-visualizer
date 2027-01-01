import { Search, Shapes } from "lucide-react";

import {
  AdminLoadError,
  AdminPageHeader,
  Button,
  EmptyState,
  Skeleton,
  SkeletonGroup,
} from "@/components/ui";
import { useAdminPatterns } from "@/hooks";
import { PatternsTable, PatternsToolbar } from "./components";

const AdminPatterns = () => {
  const patternState = useAdminPatterns();
  const { isLoading, isError, isEmpty, visiblePatterns } = patternState;

  const renderList = () => {
    if (isLoading)
      return (
        <SkeletonGroup
          label="Loading patterns"
          count={6}
          className="flex flex-col gap-3"
        >
          <Skeleton rounded="lg" className="h-16" />
        </SkeletonGroup>
      );
    if (isError)
      return (
        <AdminLoadError
          title="We couldn’t load the patterns"
          onRetry={patternState.retry}
        />
      );
    if (isEmpty)
      return (
        <EmptyState
          icon={Shapes}
          family="peach"
          title="No patterns yet"
          description="Patterns people can put on their walls will show here."
        />
      );
    if (visiblePatterns.length === 0)
      return (
        <EmptyState
          icon={Search}
          family="sky"
          title="No patterns match"
          description="Try a different name, or clear the filters."
        >
          <Button variant="outline" onClick={patternState.clearFilters}>
            Clear filters
          </Button>
        </EmptyState>
      );
    return (
      <>
        <PatternsTable patterns={visiblePatterns} />
        <p aria-live="polite" className="text-body-sm text-ink-muted">
          Showing {visiblePatterns.length} of {patternState.total} patterns
        </p>
      </>
    );
  };

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title="Patterns"
        description="Manage the patterns people can choose from."
      />

      {!isEmpty && !isError && (
        <PatternsToolbar
          filters={patternState.filters}
          onChange={patternState.updateFilters}
        />
      )}

      {renderList()}
    </div>
  );
};

export default AdminPatterns;
