import { AdminPageHeader } from '@/components/ui'
import { ADMIN_DESIGNS_TOTAL } from '@/constants'
import { useAdminDesigns } from '@/hooks'
import {
  DesignsGrid,
  DesignsNoMatch,
  DesignsSkeleton,
  DesignsToolbar,
  DesignViewModal,
} from './components'

const AdminDesigns = () => {
  const { isLoading, filters, visibleDesigns, viewedDesign, updateFilters, clearFilters, openDesign, closeDesign } =
    useAdminDesigns()

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader title="Saved designs" description="Every design saved by every user." />
      <DesignsToolbar filters={filters} onChange={updateFilters} />
      {isLoading ? (
        <DesignsSkeleton />
      ) : visibleDesigns.length === 0 ? (
        <DesignsNoMatch onClearFilters={clearFilters} />
      ) : (
        <>
          <DesignsGrid designs={visibleDesigns} onView={openDesign} />
          <p aria-live="polite" className="text-body-sm text-ink-muted">
            Showing {visibleDesigns.length} of {ADMIN_DESIGNS_TOTAL} designs
          </p>
        </>
      )}
      {viewedDesign && <DesignViewModal design={viewedDesign} onClose={closeDesign} />}
    </div>
  )
}

export default AdminDesigns
