import { Info } from "lucide-react";

import { DETECTED_HINT, EMPTY_CANVAS_HINT, TOOL_HINTS } from "@/constants";
import type { WallTool } from "@/types";

export interface CanvasHintProps {
  tool: WallTool;
  hasWalls: boolean;
  // The selected section came from a detected area.
  isDetected: boolean;
}

// Short help line shown over the canvas. Before the first wall it gives the general starting tip.
export const CanvasHint = ({ tool, hasWalls, isDetected }: CanvasHintProps) => {
  const hint =
    isDetected && tool !== "eraser" ? DETECTED_HINT : TOOL_HINTS[tool];

  return (
    <p className="pointer-events-none flex items-start gap-2.5 rounded-xl bg-surface/95 px-3.5 py-2.5 text-body-sm text-ink-soft shadow-[inset_0_0_0_1.5px_var(--color-line)]">
      <Info className="mt-0.5 size-4 flex-none text-brand-600" />
      <span>
        {hasWalls ? (
          <>
            <b className="text-ink">{hint.title}.</b> {hint.text}
          </>
        ) : (
          EMPTY_CANVAS_HINT
        )}
      </span>
    </p>
  );
};
