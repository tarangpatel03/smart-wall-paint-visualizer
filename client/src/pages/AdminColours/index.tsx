import { Palette, Plus, Search } from "lucide-react";

import {
  AdminPageHeader,
  Button,
  ConfirmModal,
  EmptyState,
  Skeleton,
  SkeletonGroup,
  Toast,
} from "@/components/ui";
import { ADMIN_COLOURS_TOTAL } from "@/constants";
import { useAdminColours } from "@/hooks";
import { ColourFormModal, ColoursTable, ColoursToolbar } from "./components";

const AdminColours = () => {
  const colourState = useAdminColours();
  const { isLoading, colours, visibleColours, filters, dialog, targetColour } =
    colourState;
  const hasNone = colours.length === 0;

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title="Colours"
        description="Manage the colours people can choose from."
      >
        <Button size="lg" onClick={colourState.openAdd}>
          <Plus /> Add colour
        </Button>
      </AdminPageHeader>

      {!hasNone && (
        <ColoursToolbar
          filters={filters}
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
      ) : hasNone ? (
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
            Showing {visibleColours.length} of {ADMIN_COLOURS_TOTAL} colours
          </p>
        </>
      )}

      {dialog?.type === "form" && (
        <ColourFormModal
          isEdit={dialog.editId !== null}
          form={colourState.form}
          nameError={colourState.nameError}
          hexError={colourState.hexError}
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
