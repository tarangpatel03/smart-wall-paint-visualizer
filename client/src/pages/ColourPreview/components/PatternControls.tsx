import type { Colour, WallPattern } from "@shared";

import { Button } from "@/components/ui";
import {
  PATTERN_ROTATION_MAX,
  PATTERN_ROTATION_MIN,
  PATTERN_SIZE_MAX,
  PATTERN_SIZE_MIN,
} from "@/constants";
import { SwatchRow } from "./SwatchRow";

export interface PatternControlsProps {
  wallPattern: WallPattern;
  // Only a motif takes a print colour.
  isMotif: boolean;
  quickColours: Colour[];
  onChange: (changes: Partial<WallPattern>) => void;
  onBrowseColours: () => void;
  onResetCorners: () => void;
}

const SLIDER_CLASSES = "h-6 w-full cursor-pointer accent-brand-600";

export const PatternControls = ({
  wallPattern,
  isMotif,
  quickColours,
  onChange,
  onBrowseColours,
  onResetCorners,
}: PatternControlsProps) => (
  <div className="flex flex-col gap-4">
    {isMotif && (
      <div
        role="group"
        aria-label="Pattern colour"
        className="flex flex-col gap-2"
      >
        <span className="text-body-sm font-bold">Pattern colour</span>
        <SwatchRow
          colours={quickColours}
          selectedId={wallPattern.colourId}
          onSelect={(colourId) => onChange({ colourId })}
        />
        <Button variant="outline" size="sm" onClick={onBrowseColours}>
          All pattern colours
        </Button>
      </div>
    )}

    <label className="flex flex-col gap-1">
      <span className="flex items-center justify-between text-body-sm font-bold">
        Size
        <span className="font-mono font-medium text-ink-soft">
          {wallPattern.size}%
        </span>
      </span>
      <input
        type="range"
        min={PATTERN_SIZE_MIN}
        max={PATTERN_SIZE_MAX}
        value={wallPattern.size}
        onChange={(event) => onChange({ size: Number(event.target.value) })}
        className={SLIDER_CLASSES}
      />
    </label>

    <label className="flex flex-col gap-1">
      <span className="flex items-center justify-between text-body-sm font-bold">
        Rotation
        <span className="font-mono font-medium text-ink-soft">
          {wallPattern.rotation}°
        </span>
      </span>
      <input
        type="range"
        min={PATTERN_ROTATION_MIN}
        max={PATTERN_ROTATION_MAX}
        value={wallPattern.rotation}
        onChange={(event) => onChange({ rotation: Number(event.target.value) })}
        className={SLIDER_CLASSES}
      />
    </label>

    <Button variant="ghost" size="sm" onClick={onResetCorners}>
      Reset corners
    </Button>
  </div>
);
