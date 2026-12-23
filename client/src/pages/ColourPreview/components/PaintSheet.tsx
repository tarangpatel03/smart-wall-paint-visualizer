import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Layers,
  Palette,
  SlidersHorizontal,
} from "lucide-react";
import type { Wall } from "@shared";

import type { PaintController } from "@/hooks";
import { PaintPanel } from "./PaintPanel";
import type { PaintSheetTab } from "@/types";

export interface PaintSheetProps {
  walls: Wall[];
  paint: PaintController;
  editWallsPath: string;
}

const TABS = [
  { value: "colours", label: "Colours", icon: Palette },
  { value: "controls", label: "Controls", icon: SlidersHorizontal },
  { value: "walls", label: "Walls", icon: Layers },
] as const;

// Bottom sheet for tablet portrait and mobile. Holds the same parts as the desktop panel in three tabs.
export const PaintSheet = ({
  walls,
  paint,
  editWallsPath,
}: PaintSheetProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tab, setTab] = useState<PaintSheetTab>("colours");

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
        <div className="flex flex-col gap-4 px-4 pb-4">
          <div
            role="tablist"
            aria-label="Paint options"
            className="grid grid-cols-3 gap-1 rounded-xl bg-linen p-1"
          >
            {TABS.map((item) => (
              <button
                key={item.value}
                type="button"
                role="tab"
                aria-selected={item.value === tab}
                onClick={() => setTab(item.value)}
                className={`flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg text-body-sm font-bold focus-visible:shadow-ring focus-visible:outline-none ${
                  item.value === tab
                    ? "bg-brand-600 text-white"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                <item.icon className="size-4" />
                {item.label}
              </button>
            ))}
          </div>
          <div className="max-h-[55vh] overflow-y-auto">
            <PaintPanel
              walls={walls}
              paint={paint}
              editWallsPath={editWallsPath}
              tab={tab}
            />
          </div>
        </div>
      )}
    </div>
  );
};
