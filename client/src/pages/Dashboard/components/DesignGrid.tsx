import { DesignCard } from "./DesignCard";
import type { Colour, ProjectSummary } from "@shared";

export interface DesignGridProps {
  designs: ProjectSummary[];
  colours: Colour[];
  menuDesignId: string | null;
  savingFavouriteId: string | null;
  onToggleFavourite: (id: string) => void;
  onToggleMenu: (id: string) => void;
  onCloseMenu: () => void;
  onRename: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDownload: (id: string) => void;
  onDelete: (id: string) => void;
}

export const DESIGN_GRID_CLASSES =
  "grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

export const DesignGrid = ({
  designs,
  colours,
  menuDesignId,
  savingFavouriteId,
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
        hexes={design.colourIds.flatMap(
          (id) => colours.find((colour) => colour.id === id)?.hex ?? [],
        )}
        isMenuOpen={menuDesignId === design.id}
        isSaving={savingFavouriteId === design.id}
        onToggleFavourite={() => onToggleFavourite(design.id)}
        onToggleMenu={() => onToggleMenu(design.id)}
        onCloseMenu={onCloseMenu}
        onRename={() => onRename(design.id)}
        onDuplicate={() => onDuplicate(design.id)}
        onDownload={() => onDownload(design.id)}
        onDelete={() => onDelete(design.id)}
      />
    ))}
  </div>
);
