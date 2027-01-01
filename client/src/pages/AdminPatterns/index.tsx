import { useState } from "react";

import { Plus, Search, Settings2, Shapes } from "lucide-react";

import {
  AdminLoadError,
  AdminPageHeader,
  Button,
  ConfirmModal,
  EmptyState,
  ManageOptionsModal,
  Skeleton,
  SkeletonGroup,
  Toast,
} from "@/components/ui";
import { PATTERN_OPTION_TYPES } from "@/constants";
import { useAdminPatterns } from "@/hooks";
import { PatternFormModal, PatternsTable, PatternsToolbar } from "./components";

const AdminPatterns = () => {
  const patternState = useAdminPatterns();
  const {
    isLoading,
    isError,
    isEmpty,
    visiblePatterns,
    dialog,
    targetPattern,
  } = patternState;
  const [isManaging, setIsManaging] = useState(false);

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
          description="Add your first pattern so people can try it on their walls."
        >
          <Button onClick={patternState.openAdd}>
            <Plus /> Add pattern
          </Button>
        </EmptyState>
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
        <PatternsTable
          patterns={visiblePatterns}
          onEdit={patternState.openEdit}
          onDelete={patternState.openDelete}
        />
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
      >
        <div className="flex flex-wrap gap-2.5">
          <Button
            size="lg"
            variant="outline"
            onClick={() => setIsManaging(true)}
          >
            <Settings2 /> Manage styles
          </Button>
          <Button size="lg" onClick={patternState.openAdd}>
            <Plus /> Add pattern
          </Button>
        </div>
      </AdminPageHeader>

      {!isEmpty && !isError && (
        <PatternsToolbar
          filters={patternState.filters}
          onChange={patternState.updateFilters}
        />
      )}

      {renderList()}

      {dialog?.type === "form" && (
        <PatternFormModal
          isEdit={dialog.editId !== null}
          form={patternState.form}
          errors={patternState.errors}
          saveError={patternState.saveError}
          isSaving={patternState.isSaving}
          onChange={patternState.updateForm}
          onPickFile={patternState.pickFile}
          onSubmit={(event) => void patternState.savePattern(event)}
          onClose={patternState.closeDialog}
        />
      )}
      {dialog?.type === "delete" && targetPattern && (
        <ConfirmModal
          titleId="delete-pattern-title"
          title={`Remove “${targetPattern.name}”?`}
          description="It will disappear from the pattern library. Saved designs that already use it keep their look."
          cancelLabel="Keep pattern"
          confirmLabel="Remove pattern"
          onConfirm={patternState.removePattern}
          onClose={patternState.closeDialog}
        />
      )}
      {isManaging && (
        <ManageOptionsModal
          types={PATTERN_OPTION_TYPES}
          onClose={() => setIsManaging(false)}
        />
      )}
      {patternState.toastMessage && (
        <Toast
          message={patternState.toastMessage}
          onDismiss={patternState.dismissToast}
        />
      )}
    </div>
  );
};

export default AdminPatterns;
