import { useState } from "react";
import type { ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export interface WallListSheetProps {
  wallCount: number;
  children: ReactNode;
}

// Bottom sheet for tablet portrait and mobile. Shows a peek bar that opens the wall list.
export const WallListSheet = ({ wallCount, children }: WallListSheetProps) => {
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
          <b className="font-display text-h5 font-normal">Sections</b>
          <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-linen px-2 text-body-sm font-bold text-ink-soft">
            {wallCount}
          </span>
          <span className="ml-auto flex items-center gap-1 text-body-sm font-bold text-brand-700">
            {isOpen ? "Hide list" : "Show list"}
            {isOpen ? (
              <ChevronDown className="size-4" />
            ) : (
              <ChevronUp className="size-4" />
            )}
          </span>
        </span>
      </button>
      {isOpen && (
        <div className="max-h-[50vh] overflow-y-auto px-4 pb-4 enter-fade">
          {children}
        </div>
      )}
    </div>
  );
};
