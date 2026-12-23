import type { CSSProperties } from "react";
import type { Colour, Wall } from "@shared";

import { CompareIcon } from "@/components/ui/icons";
import { RoomScene } from "@/components/ui/room";
import { Tag } from "@/components/ui";
import { SAMPLE_ROOM_COLOUR } from "@/constants";
import { useCompareSlider } from "@/hooks";
import type { CompareMode, PaintTrial } from "@/types";
import {
  getBrightnessOverlay,
  getFinishSheen,
  getWallColour,
  pointsToPath,
} from "@/utils";

export interface PaintCanvasProps {
  walls: Wall[];
  colours: Colour[];
  trial: PaintTrial;
  compareMode: CompareMode;
  zoom: number;
  isLoading: boolean;
}

export const PaintCanvas = ({
  walls,
  colours,
  trial,
  compareMode,
  zoom,
  isLoading,
}: PaintCanvasProps) => {
  const { position, handleChange } = useCompareSlider();
  // The one runtime value Tailwind cannot know in advance. Everything else is a class.
  const positionStyle = {
    "--slider-position": position / 100,
  } as CSSProperties;
  const brightness = getBrightnessOverlay(trial.brightness);
  const sheen = getFinishSheen(trial);
  const isCompare = compareMode === "compare";

  // Draws one wall in a single flat colour. Brush walls are strokes, polygon walls are filled shapes.
  const renderShape = (wall: Wall, colour: string) =>
    wall.kind === "polygon" ? (
      <path d={pointsToPath(wall.points, true)} fill={colour} />
    ) : (
      wall.strokes.map((stroke, index) => (
        <path
          key={index}
          d={pointsToPath(
            stroke.length === 1 ? [stroke[0], stroke[0]] : stroke,
            false,
          )}
          vectorEffect="non-scaling-stroke"
          strokeWidth={wall.brushSize * zoom}
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke={colour}
          className="fill-none"
        />
      ))
    );

  const before = <RoomScene room="living" wallColour={SAMPLE_ROOM_COLOUR} />;

  const after = (
    <>
      <RoomScene room="living" wallColour={SAMPLE_ROOM_COLOUR} />
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full"
      >
        {walls.map((wall) => (
          <g key={wall.id}>
            <g opacity={trial.opacity / 100}>
              {renderShape(
                wall,
                getWallColour(colours, trial, wall.id)?.hex ?? "transparent",
              )}
            </g>
            <g opacity={brightness.opacity}>
              {renderShape(wall, brightness.fill)}
            </g>
            <g opacity={sheen}>{renderShape(wall, "#FFFFFF")}</g>
            {trial.isDualTone &&
              wall.id === trial.selectedWallId &&
              wall.kind === "polygon" && (
                <path
                  d={pointsToPath(wall.points, true)}
                  vectorEffect="non-scaling-stroke"
                  strokeWidth={3}
                  className="fill-none stroke-brand-600"
                />
              )}
          </g>
        ))}
      </svg>
    </>
  );

  return (
    <div
      style={positionStyle}
      className="group relative isolate aspect-[8/5] w-full overflow-hidden rounded-2xl bg-linen select-none"
    >
      <div
        style={{ transform: `scale(${zoom})` }}
        className="absolute inset-0 origin-center"
      >
        {compareMode === "before" ? before : after}
        {isCompare && (
          <div className="absolute inset-0 [clip-path:inset(0_calc(100%_-_100%_*_var(--slider-position))_0_0)]">
            {before}
          </div>
        )}
      </div>
      {isCompare && (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-[calc(100%_*_var(--slider-position))] -ml-[1.5px] w-[3px] bg-white shadow-[0_0_8px_rgb(0_0_0/0.3)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-[calc(22px_+_(100%_-_44px)_*_var(--slider-position))] -mt-[22px] -ml-[22px] flex size-11 items-center justify-center rounded-full bg-white text-brand-700 shadow-md group-focus-within:shadow-ring"
          >
            <CompareIcon className="size-6" />
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={position}
            onChange={handleChange}
            aria-label="Drag to compare before and after"
            className="absolute inset-0 size-full cursor-ew-resize appearance-none bg-transparent opacity-0 [&::-moz-range-thumb]:h-[1200px] [&::-moz-range-thumb]:w-11 [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-transparent [&::-webkit-slider-thumb]:h-[1200px] [&::-webkit-slider-thumb]:w-11 [&::-webkit-slider-thumb]:appearance-none"
          />
        </>
      )}
      <Tag
        family={compareMode === "before" ? "sky" : "eucalyptus"}
        className="pointer-events-none absolute top-3.5 left-3.5 shadow-[0_1px_3px_rgb(0_0_0/0.15)]"
      >
        {compareMode === "before"
          ? "Before"
          : compareMode === "after"
            ? "After"
            : "Before | After"}
      </Tag>
      {isLoading && (
        <div
          role="status"
          className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-surface/85 text-center"
        >
          <b className="font-display text-h5 font-normal">
            Mixing your colours…
          </b>
          <span className="text-body-sm text-ink-soft">
            Getting your walls ready.
          </span>
        </div>
      )}
    </div>
  );
};
