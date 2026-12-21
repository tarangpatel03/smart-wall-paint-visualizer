import { ADMIN_DESIGN_GRID_CLASS } from '@/constants/adminDesign.constant'
import { AdminDesignCard } from '@/pages/AdminDesigns/components/AdminDesignCard'
import type { AdminDesign } from '@/types/adminDesign.type'

export interface DesignsGridProps {
  designs: AdminDesign[]
  onView: (id: number) => void
}

export const DesignsGrid = ({ designs, onView }: DesignsGridProps) => (
  <div className={ADMIN_DESIGN_GRID_CLASS}>
    {designs.map((design) => (
      <AdminDesignCard key={design.id} design={design} onView={onView} />
    ))}
  </div>
)
