import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { Wall } from "@shared";

import type { PaintController } from "@/hooks";
import { PaintPanel } from "./PaintPanel";

export interface PaintSheetProps {
  walls: Wall[];
  paint: PaintController;
  editWallsPath: string;
}

// Bottom sheet for tablet portrait and mobile. Holds the same panel as desktop.
export const PaintSheet = ({
  walls,
  paint,
  editWallsPath,
}: PaintSheetProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col rounded-t-2xl bg-surface shadow-[inset_0_0_0_1.5px_var(--color-line)]">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
        className="flex cursor-pointer flex-col items-center gap-2 px-4 pt-2.5 pb-3 focus-visible:shadow-ring focus-visible:outline-none"
      >
        <span aria-hidden className="h-1.5 w-10 rounded-full bg-line" />
        <span className="flex w-full items-center gap-2">
          <b className="font-display text-h5 font-normal">
            Colours and controls
          </b>
          <span className="ml-auto flex items-center gap-1 text-body-sm font-bold text-brand-700">
            {isOpen ? "Close" : "Open"}
            {isOpen ? (
              <ChevronDown className="size-4" />
            ) : (
              <ChevronUp className="size-4" />
            )}
          </span>
        </span>
      </button>
      {isOpen && (
        <div className="max-h-[55vh] overflow-y-auto px-4 pb-4 enter-fade">
          <PaintPanel
            walls={walls}
            paint={paint}
            editWallsPath={editWallsPath}
          />
        </div>
      )}
    </div>
  );
};
