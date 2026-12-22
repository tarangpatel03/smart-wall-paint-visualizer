import { ADMIN_COLOUR_GRID_CLASS } from "@/constants";
import { ColourRow } from "./ColourRow";
import type { AdminColour } from "@/types";

export interface ColoursTableProps {
  colours: AdminColour[];
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export const ColoursTable = ({
  colours,
  onEdit,
  onDelete,
}: ColoursTableProps) => (
  <div className="lg:overflow-hidden lg:rounded-2xl lg:bg-surface lg:shadow-sm lg:ring-1 lg:ring-line">
    <div
      aria-hidden="true"
      className={`hidden border-b-[1.5px] border-line bg-linen px-5 py-3 text-caption font-bold text-ink-soft ${ADMIN_COLOUR_GRID_CLASS}`}
    >
      <span>Colour</span>
      <span>HEX</span>
      <span>Brand</span>
      <span>Finishes</span>
      <span className="hidden xl:block">Tags</span>
      <span>Status</span>
      <span className="text-right">Actions</span>
    </div>
    <ul
      aria-label="Colours"
      className="flex flex-col gap-3 lg:gap-0 lg:divide-y-[1.5px] lg:divide-line"
    >
      {colours.map((colour) => (
        <ColourRow
          key={colour.id}
          colour={colour}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  </div>
);
