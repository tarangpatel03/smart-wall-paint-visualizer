import { ChevronDown, ChevronUp } from "lucide-react";
import type { Colour, Pattern, Wall, WallPattern, WallSettings } from "@shared";

import { Button } from "@/components/ui";
import { FINISHES } from "@/constants";
import { AdjustControls } from "./AdjustControls";
import { PatternControls } from "./PatternControls";
import { SwatchRow } from "./SwatchRow";

export interface SectionCardProps {
  wall: Wall;
  // Undefined when unpainted or while the colours load.
  colour: Colour | undefined;
  isUnpainted: boolean;
  settings: WallSettings;
  quickColours: Colour[];
  isOpen: boolean;
  onOpen: () => void;
  onChooseColour: (id: string) => void;
  onBrowse: () => void;
  onChange: (changes: Partial<WallSettings>) => void;
  // Undefined when the wall is plain paint.
  wallPattern: WallPattern | undefined;
  // Undefined until the patterns load.
  pattern: Pattern | undefined;
  quickPatternColours: Colour[];
  onBrowsePatterns: () => void;
  onRemovePattern: () => void;
  onChangePattern: (changes: Partial<WallPattern>) => void;
  onBrowsePatternColours: () => void;
  onResetCorners: () => void;
}

export const SectionCard = ({
  wall,
  colour,
  isUnpainted,
  settings,
  quickColours,
  isOpen,
  onOpen,
  onChooseColour,
  onBrowse,
  onChange,
  wallPattern,
  pattern,
  quickPatternColours,
  onBrowsePatterns,
  onRemovePattern,
  onChangePattern,
  onBrowsePatternColours,
  onResetCorners,
}: SectionCardProps) => {
  const subtitle = isUnpainted
    ? "Not painted"
    : !colour
      ? "Loading colour…"
      : isOpen
        ? `${colour.name} · ${colour.code}`
        : `${colour.name} · ${settings.finish} · ${settings.opacity}%`;
  const Chevron = isOpen ? ChevronUp : ChevronDown;

  return (
    <li
      className={`flex flex-col gap-3.5 rounded-2xl p-3.5 ${
        isOpen
          ? "shadow-[inset_0_0_0_2.5px_var(--color-brand-600)]"
          : "shadow-[inset_0_0_0_1.5px_var(--color-line)]"
      }`}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onOpen}
        className="flex cursor-pointer items-center gap-3 text-left focus-visible:shadow-ring focus-visible:outline-none"
      >
        <span
          aria-hidden
          className="size-9 flex-none rounded-lg bg-linen shadow-[inset_0_0_0_1.5px_rgb(0_0_0/0.1)]"
          style={colour ? { backgroundColor: colour.hex } : undefined}
        />
        <span className="flex min-w-0 flex-1 flex-col">
          <b className="truncate text-body font-bold">{wall.name}</b>
          <span className="truncate text-body-sm text-ink-soft">
            {subtitle}
          </span>
        </span>
        <Chevron className="size-5 flex-none text-ink-muted" />
      </button>

      {isOpen && (
        <>
          <SwatchRow
            colours={quickColours}
            selectedId={colour?.id}
            onSelect={onChooseColour}
          />
          <Button variant="outline" size="sm" onClick={onBrowse}>
            Browse all colours
          </Button>
          {!isUnpainted && (
            <>
              {!wallPattern ? (
                <Button variant="outline" size="sm" onClick={onBrowsePatterns}>
                  Add pattern
                </Button>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="min-w-0 flex-1 truncate text-body-sm">
                    Pattern: <b>{pattern?.name ?? "…"}</b>
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={onBrowsePatterns}
                  >
                    Change
                  </Button>
                  <Button variant="ghost" size="sm" onClick={onRemovePattern}>
                    Remove
                  </Button>
                </div>
              )}
              {wallPattern && (
                <PatternControls
                  wallPattern={wallPattern}
                  isMotif={pattern?.kind === "motif"}
                  quickColours={quickPatternColours}
                  onChange={onChangePattern}
                  onBrowseColours={onBrowsePatternColours}
                  onResetCorners={onResetCorners}
                />
              )}
              <AdjustControls
                settings={settings}
                availableFinishes={
                  colour?.finishes ?? FINISHES.map((finish) => finish.name)
                }
                onChange={onChange}
              />
            </>
          )}
        </>
      )}
    </li>
  );
};
