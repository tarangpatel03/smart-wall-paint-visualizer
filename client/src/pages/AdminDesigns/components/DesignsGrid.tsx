import type { AdminDesign, Colour } from "@shared";

import { ADMIN_DESIGN_GRID_CLASS } from "@/constants";
import { AdminDesignCard } from "./AdminDesignCard";

export interface DesignsGridProps {
  designs: AdminDesign[];
  colours: Colour[];
  onView: (id: string) => void;
}

export const DesignsGrid = ({ designs, colours, onView }: DesignsGridProps) => (
  <div className={ADMIN_DESIGN_GRID_CLASS}>
    {designs.map((design) => (
      <AdminDesignCard
        key={design.id}
        design={design}
        colours={colours}
        onView={onView}
      />
    ))}
  </div>
);
