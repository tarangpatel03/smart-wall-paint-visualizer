import { Maximize, ZoomIn, ZoomOut } from "lucide-react";

import { WALL_TOOLS, ZOOM_MAX, ZOOM_MIN } from "@/constants";
import type { WallTool } from "@/types";
import { formatZoom } from "@/utils";

export interface WallToolbarProps {
  tool: WallTool;
  zoom: number;
  onChooseTool: (tool: WallTool) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFit: () => void;
}

const BUTTON_CLASSES =
  "inline-flex h-11 flex-none cursor-pointer items-center justify-center gap-2 rounded-xl text-[15px] font-bold focus-visible:shadow-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50";

const IDLE_CLASSES =
  "bg-surface text-ink shadow-[inset_0_0_0_1.5px_var(--color-field),inset_0_-3px_0_var(--color-line)] hover:bg-linen";

const ACTIVE_CLASSES =
  "bg-brand-600 text-white shadow-[inset_0_-3px_0_var(--color-brand-800)]";

export const WallToolbar = ({
  tool,
  zoom,
  onChooseTool,
  onZoomIn,
  onZoomOut,
  onFit,
}: WallToolbarProps) => (
  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
    <div
      role="group"
      aria-label="Selection tools"
      className="flex items-center gap-2"
    >
      {WALL_TOOLS.map((option) => (
        <button
          key={option.tool}
          type="button"
          aria-pressed={option.tool === tool}
          aria-label={option.label}
          onClick={() => onChooseTool(option.tool)}
          className={`${BUTTON_CLASSES} size-11 sm:w-auto sm:px-4 ${option.tool === tool ? ACTIVE_CLASSES : IDLE_CLASSES}`}
        >
          <option.icon className="size-5" />
          <span className="hidden sm:inline">{option.label}</span>
        </button>
      ))}
    </div>
    <div role="group" aria-label="Zoom" className="flex items-center gap-2">
      <button
        type="button"
        aria-label="Zoom out"
        disabled={zoom <= ZOOM_MIN}
        onClick={onZoomOut}
        className={`${BUTTON_CLASSES} size-11 ${IDLE_CLASSES}`}
      >
        <ZoomOut className="size-5" />
      </button>
      <span
        aria-live="polite"
        className="w-14 text-center font-mono text-[15px] font-medium text-ink-soft"
      >
        {formatZoom(zoom)}
      </span>
      <button
        type="button"
        aria-label="Zoom in"
        disabled={zoom >= ZOOM_MAX}
        onClick={onZoomIn}
        className={`${BUTTON_CLASSES} size-11 ${IDLE_CLASSES}`}
      >
        <ZoomIn className="size-5" />
      </button>
      <button
        type="button"
        aria-label="Fit to screen"
        disabled={zoom === ZOOM_MIN}
        onClick={onFit}
        className={`${BUTTON_CLASSES} size-11 ${IDLE_CLASSES}`}
      >
        <Maximize className="size-5" />
      </button>
    </div>
  </div>
);
