import { Plus } from 'lucide-react'

import { AdminPageHeader } from '@/components/ui/AdminPageHeader'
import { Button } from '@/components/ui/Button'
import { Toast } from '@/components/ui/Toast'
import { ADMIN_COLOURS_TOTAL } from '@/constants/adminColour.constant'
import { useAdminColours } from '@/hooks/useAdminColours'
import { ColourFormModal } from '@/pages/AdminColours/components/ColourFormModal'
import { ColoursEmpty } from '@/pages/AdminColours/components/ColoursEmpty'
import { ColoursSkeleton } from '@/pages/AdminColours/components/ColoursSkeleton'
import { ColoursTable } from '@/pages/AdminColours/components/ColoursTable'
import { ColoursToolbar } from '@/pages/AdminColours/components/ColoursToolbar'
import { DeleteColourModal } from '@/pages/AdminColours/components/DeleteColourModal'

const AdminColours = () => {
  const colourState = useAdminColours()
  const { isLoading, colours, visibleColours, filters, dialog, targetColour } = colourState
  const hasNone = colours.length === 0

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader title="Colours" description="Manage the colours people can choose from.">
        <Button size="lg" onClick={colourState.openAdd}>
          <Plus /> Add colour
        </Button>
      </AdminPageHeader>

      {!hasNone && <ColoursToolbar filters={filters} onChange={colourState.updateFilters} />}

      {isLoading ? (
        <ColoursSkeleton />
      ) : hasNone ? (
        <ColoursEmpty variant="none" onAdd={colourState.openAdd} onClearFilters={colourState.clearFilters} />
      ) : visibleColours.length === 0 ? (
        <ColoursEmpty variant="no-match" onAdd={colourState.openAdd} onClearFilters={colourState.clearFilters} />
      ) : (
        <>
          <ColoursTable colours={visibleColours} onEdit={colourState.openEdit} onDelete={colourState.openDelete} />
          <p aria-live="polite" className="text-body-sm text-ink-muted">
            Showing {visibleColours.length} of {ADMIN_COLOURS_TOTAL} colours
          </p>
        </>
      )}

      {dialog?.type === 'form' && (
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
      {dialog?.type === 'delete' && targetColour && (
        <DeleteColourModal
          name={targetColour.name}
          onConfirm={colourState.removeColour}
          onClose={colourState.closeDialog}
        />
      )}
      {colourState.toastMessage && <Toast message={colourState.toastMessage} onDismiss={colourState.dismissToast} />}
    </div>
  )
}

export default AdminColours
