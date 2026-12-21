import { AdminPageHeader } from '@/components/ui/AdminPageHeader'
import { ADMIN_DESIGNS_TOTAL } from '@/constants/adminDesign.constant'
import { useAdminDesigns } from '@/hooks/useAdminDesigns'
import { DesignsGrid } from '@/pages/AdminDesigns/components/DesignsGrid'
import { DesignsNoMatch } from '@/pages/AdminDesigns/components/DesignsNoMatch'
import { DesignsSkeleton } from '@/pages/AdminDesigns/components/DesignsSkeleton'
import { DesignsToolbar } from '@/pages/AdminDesigns/components/DesignsToolbar'
import { DesignViewModal } from '@/pages/AdminDesigns/components/DesignViewModal'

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
