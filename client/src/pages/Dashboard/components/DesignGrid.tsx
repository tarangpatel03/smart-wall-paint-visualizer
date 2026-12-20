import { DesignCard } from '@/pages/Dashboard/components/DesignCard'
import type { DesignItem } from '@/types/dashboard.type'

export interface DesignGridProps {
  designs: DesignItem[]
  menuDesignId: number | null
  onToggleFavourite: (id: number) => void
  onToggleMenu: (id: number) => void
  onCloseMenu: () => void
  onRename: (id: number) => void
  onDuplicate: (id: number) => void
  onDownload: () => void
  onDelete: (id: number) => void
}

export const DESIGN_GRID_CLASSES = 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'

export const DesignGrid = ({
  designs,
  menuDesignId,
  onToggleFavourite,
  onToggleMenu,
  onCloseMenu,
  onRename,
  onDuplicate,
  onDownload,
  onDelete,
}: DesignGridProps) => (
  <div className={DESIGN_GRID_CLASSES}>
    {designs.map((design) => (
      <DesignCard
        key={design.id}
        design={design}
        isMenuOpen={menuDesignId === design.id}
        onToggleFavourite={() => onToggleFavourite(design.id)}
        onToggleMenu={() => onToggleMenu(design.id)}
        onCloseMenu={onCloseMenu}
        onRename={() => onRename(design.id)}
        onDuplicate={() => onDuplicate(design.id)}
        onDownload={onDownload}
        onDelete={() => onDelete(design.id)}
      />
    ))}
  </div>
)
