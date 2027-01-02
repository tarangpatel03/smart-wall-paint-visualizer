import { Hand, Maximize, ZoomIn, ZoomOut } from "lucide-react";

import { ZOOM_MAX, ZOOM_MIN } from "@/constants";
import type { CompareMode } from "@/types";
import { formatZoom } from "@/utils";

export interface CompareToggleProps {
  mode: CompareMode;
  zoom: number;
  isPanning: boolean;
  onChangeMode: (mode: CompareMode) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFit: () => void;
  onTogglePan: () => void;
}

const MODES: { value: CompareMode; label: string }[] = [
  { value: "before", label: "Before" },
  { value: "compare", label: "Compare" },
  { value: "after", label: "After" },
];

const ICON_BUTTON_CLASSES =
  "flex size-11 flex-none cursor-pointer items-center justify-center rounded-xl bg-surface text-ink shadow-[inset_0_0_0_1.5px_var(--color-field),inset_0_-3px_0_var(--color-line)] press hover:bg-linen not-disabled:active:bg-line not-disabled:active:shadow-[inset_0_0_0_1.5px_var(--color-field)] focus-visible:shadow-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50";

// Before, compare and after switch plus the zoom controls. Above the photo, except on phones,
// where `contents` lets the parent column place the zoom row below it.
export const CompareToggle = ({
  mode,
  zoom,
  isPanning,
  onChangeMode,
  onZoomIn,
  onZoomOut,
  onFit,
  onTogglePan,
}: CompareToggleProps) => (
  <div className="contents sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6 sm:gap-y-3">
    <div
      role="group"
      aria-label="Compare view"
      className="flex rounded-xl bg-linen p-1"
    >
      {MODES.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === mode}
          onClick={() => onChangeMode(option.value)}
          className={`h-9 flex-1 cursor-pointer rounded-lg px-4 sm:flex-nonetext-[15px] font-bold focus-visible:shadow-ring focus-visible:outline-none ${
            option.value === mode
              ? "bg-brand-600 text-white"
              : "text-ink-soft hover:text-ink"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
    <div
      role="group"
      aria-label="Zoom"
      className="flex items-center justify-center gap-2 max-sm:order-1"
    >
      <button
        type="button"
        aria-label="Zoom out"
        disabled={zoom <= ZOOM_MIN}
        onClick={onZoomOut}
        className={ICON_BUTTON_CLASSES}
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
        className={ICON_BUTTON_CLASSES}
      >
        <ZoomIn className="size-5" />
      </button>
      <button
        type="button"
        aria-label="Fit to screen"
        disabled={zoom === ZOOM_MIN}
        onClick={onFit}
        className={ICON_BUTTON_CLASSES}
      >
        <Maximize className="size-5" />
      </button>
      <button
        type="button"
        aria-label="Pan"
        aria-pressed={isPanning}
        disabled={zoom <= ZOOM_MIN}
        onClick={onTogglePan}
        className={`${ICON_BUTTON_CLASSES} ${isPanning ? "bg-brand-600! text-white!" : ""}`}
      >
        <Hand className="size-5" />
      </button>
    </div>
  </div>
);
