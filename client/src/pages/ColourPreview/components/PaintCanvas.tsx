import { useRef } from "react";
import type { CSSProperties, PointerEvent, RefObject } from "react";
import type { Colour, Wall, PaintTrial, WallPattern } from "@shared";

import { Button, ButtonLink, Tag } from "@/components/ui";
import { CompareIcon } from "@/components/ui/icons";
import { MISSING_PHOTO, ROUTE_PATHS } from "@/constants";
import { useCompareSlider, usePaintRender } from "@/hooks";
import type { CompareMode, ViewState } from "@/types";
import { getPhotoFrameStyle, getWallShapes, pointsToPath } from "@/utils";
import { CornerHandles } from "./CornerHandles";

export interface PaintCanvasProps {
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  walls: Wall[];
  colours: Colour[];
  trial: PaintTrial;
  compareMode: CompareMode;
  view: ViewState;
  isPanning: boolean;
  onPan: (dx: number, dy: number) => void;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  onPainted: (isPainted: boolean) => void;
  onChangeCorners: (corners: WallPattern["corners"]) => void;
}

export const PaintCanvas = ({
  imageUrl,
  imageWidth,
  imageHeight,
  walls,
  colours,
  trial,
  compareMode,
  view,
  isPanning,
  onPan,
  canvasRef,
  onPainted,
  onChangeCorners,
}: PaintCanvasProps) => {
  const lastPanRef = useRef<{ x: number; y: number } | null>(null);
  const { position, handleChange } = useCompareSlider();
  const {
    isLoading,
    isError,
    isSegmenting,
    progress,
    retry,
    isPatternLoading,
    isPatternError,
    retryPatterns,
  } = usePaintRender({
    imageUrl,
    walls,
    colours,
    trial,
    canvasRef,
    onPainted,
  });
  // The one runtime value Tailwind cannot know in advance. Everything else is a class.
  const positionStyle = {
    "--slider-position": position / 100,
  } as CSSProperties;
  const isCompare = compareMode === "compare";
  const selectedWall = walls.find((wall) => wall.id === trial.selectedWallId);
  const outlines = selectedWall
    ? getWallShapes(selectedWall).filter((shape) => shape.kind === "polygon")
    : [];
  // Handles show only on the painted picture, and would get in the way of panning.
  const corners =
    compareMode === "after" && !isPanning && !isLoading && !isError
      ? selectedWall && trial.wallPatterns?.[selectedWall.id]?.corners
      : undefined;

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!isPanning) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    lastPanRef.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const last = lastPanRef.current;
    if (!isPanning || !last) return;
    const rect = event.currentTarget.getBoundingClientRect();
    onPan(
      ((event.clientX - last.x) / rect.width) * 100,
      ((event.clientY - last.y) / rect.height) * 100,
    );
    lastPanRef.current = { x: event.clientX, y: event.clientY };
  };

  const stopPan = () => {
    lastPanRef.current = null;
  };

  // The original photo, drawn over the painted canvas in Before and Compare.
  const before = (
    <img
      src={imageUrl}
      alt="Your room photo"
      draggable={false}
      className="absolute inset-0 size-full object-fill"
    />
  );

  return (
    <div
      style={{
        ...positionStyle,
        ...getPhotoFrameStyle(imageWidth, imageHeight),
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={stopPan}
      onPointerCancel={stopPan}
      className={`group relative isolate mx-auto overflow-hidden rounded-2xl bg-linen select-none md:[--photo-max-height:max(20rem,100vh_-_18.5rem)] ${isPanning ? "cursor-grab touch-none active:cursor-grabbing" : ""}`}
    >
      <div
        style={{
          transform: `translate(${view.panX}%, ${view.panY}%) scale(${view.zoom})`,
        }}
        className="absolute inset-0 origin-center"
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Your room photo with the paint applied"
          className="absolute inset-0 size-full"
        />
        {outlines.length > 0 && (
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
            className="pointer-events-none absolute inset-0 size-full"
          >
            {outlines.map((shape, index) => (
              <path
                key={index}
                d={pointsToPath(shape.points, true)}
                vectorEffect="non-scaling-stroke"
                strokeWidth={3}
                className="fill-none stroke-brand-600"
              />
            ))}
          </svg>
        )}
        {corners && (
          <CornerHandles
            corners={corners}
            zoom={view.zoom}
            onChange={onChangeCorners}
          />
        )}
        {compareMode === "before" && before}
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
            className={`absolute inset-0 size-full cursor-ew-resize appearance-none bg-transparent opacity-0 [&::-moz-range-thumb]:h-[1200px] [&::-moz-range-thumb]:w-11 [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-transparent [&::-webkit-slider-thumb]:h-[1200px] [&::-webkit-slider-thumb]:w-11 [&::-webkit-slider-thumb]:appearance-none ${isPanning ? "pointer-events-none" : ""}`}
          />
        </>
      )}
      {/* The tag would cover a corner handle. */}
      {!corners && (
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
      )}
      {(isPatternLoading || isPatternError) && (
        <div
          role={isPatternError ? "alert" : "status"}
          className="absolute bottom-3.5 left-1/2 flex w-max max-w-[calc(100%_-_28px)] -translate-x-1/2 items-center gap-3 rounded-full bg-surface/95 px-4 py-2 text-body-sm shadow-md"
        >
          {isPatternError ? "Couldn’t load the pattern" : "Loading pattern…"}
          {isPatternError && (
            <Button variant="outline" size="sm" onClick={retryPatterns}>
              Try again
            </Button>
          )}
        </div>
      )}
      {isLoading && (
        <div
          role="status"
          className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-surface/85 text-center"
        >
          <b className="font-display text-h5 font-normal">
            {isSegmenting ? "Finding your walls…" : "Mixing your colours…"}
          </b>
          <span className="text-body-sm text-ink-soft">
            {!isSegmenting
              ? "Getting your walls ready."
              : progress > 0 && progress < 100
                ? `Analysing your room (${Math.round(progress)}%)`
                : "Analysing your room."}
          </span>
        </div>
      )}
      {isError && (
        <div
          role="alert"
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-surface/90 p-4 text-center"
        >
          <b className="font-display text-h5 font-normal">
            {MISSING_PHOTO.title}
          </b>
          <span className="text-body-sm text-ink-soft">
            {MISSING_PHOTO.description}
          </span>
          <div className="flex flex-wrap justify-center gap-2">
            <Button variant="outline" size="sm" onClick={retry}>
              Try again
            </Button>
            <ButtonLink to={ROUTE_PATHS.upload} size="sm">
              Upload a new photo
            </ButtonLink>
          </div>
        </div>
      )}
    </div>
  );
};
