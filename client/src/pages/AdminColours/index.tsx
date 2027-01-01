import { useState } from "react";

import { Palette, Plus, Search, Settings2 } from "lucide-react";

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
import { COLOUR_OPTION_TYPES } from "@/constants";
import { useAdminColours } from "@/hooks";
import { ColourFormModal, ColoursTable, ColoursToolbar } from "./components";

const AdminColours = () => {
  const colourState = useAdminColours();
  const { isLoading, isError, isEmpty, visibleColours, dialog, targetColour } =
    colourState;
  const [isManaging, setIsManaging] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title="Colours"
        description="Manage the colours people can choose from."
      >
        <div className="flex flex-wrap gap-2.5">
          <Button
            size="lg"
            variant="outline"
            onClick={() => setIsManaging(true)}
          >
            <Settings2 /> Manage options
          </Button>
          <Button size="lg" onClick={colourState.openAdd}>
            <Plus /> Add colour
          </Button>
        </div>
      </AdminPageHeader>

      {!isEmpty && !isError && (
        <ColoursToolbar
          filters={colourState.filters}
          onChange={colourState.updateFilters}
        />
      )}

      {isLoading ? (
        <SkeletonGroup
          label="Loading colours"
          count={6}
          className="flex flex-col gap-3"
        >
          <Skeleton rounded="lg" className="h-16" />
        </SkeletonGroup>
      ) : isError ? (
        <AdminLoadError
          title="We couldn’t load the colours"
          onRetry={colourState.retry}
        />
      ) : isEmpty ? (
        <EmptyState
          icon={Palette}
          family="peach"
          title="No colours yet"
          description="Add your first colour so people can try it on their walls."
        >
          <Button onClick={colourState.openAdd}>
            <Plus /> Add colour
          </Button>
        </EmptyState>
      ) : visibleColours.length === 0 ? (
        <EmptyState
          icon={Search}
          family="sky"
          title="No colours match"
          description="Try a different name, HEX or code, or clear the filters."
        >
          <Button variant="outline" onClick={colourState.clearFilters}>
            Clear filters
          </Button>
        </EmptyState>
      ) : (
        <>
          <ColoursTable
            colours={visibleColours}
            onEdit={colourState.openEdit}
            onDelete={colourState.openDelete}
          />
          <p aria-live="polite" className="text-body-sm text-ink-muted">
            Showing {visibleColours.length} of {colourState.total} colours
          </p>
        </>
      )}

      {dialog?.type === "form" && (
        <ColourFormModal
          isEdit={dialog.editId !== null}
          form={colourState.form}
          errors={colourState.errors}
          saveError={colourState.saveError}
          isSaving={colourState.isSaving}
          onChange={colourState.updateForm}
          onSubmit={colourState.saveColour}
          onClose={colourState.closeDialog}
        />
      )}
      {dialog?.type === "delete" && targetColour && (
        <ConfirmModal
          titleId="delete-colour-title"
          title={`Remove “${targetColour.name}”?`}
          description="It will disappear from the colour library. Saved designs that already use it keep their look."
          cancelLabel="Keep colour"
          confirmLabel="Remove colour"
          onConfirm={colourState.removeColour}
          onClose={colourState.closeDialog}
        />
      )}
      {isManaging && (
        <ManageOptionsModal
          types={COLOUR_OPTION_TYPES}
          onClose={() => setIsManaging(false)}
        />
      )}
      {colourState.toastMessage && (
        <Toast
          message={colourState.toastMessage}
          onDismiss={colourState.dismissToast}
        />
      )}
    </div>
  );
};

export default AdminColours;
