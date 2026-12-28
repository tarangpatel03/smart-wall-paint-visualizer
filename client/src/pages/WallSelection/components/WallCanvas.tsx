import { useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent } from "react";
import type { Point, Wall } from "@shared";

import {
  MIN_POLYGON_POINTS,
  POINT_TOUCH_PX,
  POINT_VISIBLE_PX,
  SEGMENT_OVERLAY_MAX_SIDE,
} from "@/constants";
import type { Segment, ViewState, WallTool } from "@/types";
import {
  drawSegmentOverlay,
  getPhotoFrameStyle,
  getSegmentCentre,
  getWallCentre,
  isErased,
  pointsToPath,
} from "@/utils";

export interface WallCanvasProps {
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  walls: Wall[];
  segments: Segment[];
  showAreas: boolean;
  selectedId: string | null;
  tool: WallTool;
  draft: Point[];
  brushSize: number;
  view: ViewState;
  onAddDraftPoint: (point: Point) => void;
  onCloseDraft: () => void;
  onStroke: (stroke: Point[], sizePercent: number) => void;
  onErase: (stroke: Point[], sizePercent: number) => void;
  onMovePoint: (id: string, index: number, point: Point) => void;
  onInsertPoint: (id: string, afterIndex: number, point: Point) => void;
  onSelectWall: (id: string) => void;
  onPan: (dx: number, dy: number) => void;
}

const CURSORS: Record<WallTool, string> = {
  polygon: "cursor-crosshair",
  brush: "cursor-crosshair",
  eraser: "cursor-cell",
  pan: "cursor-grab active:cursor-grabbing",
};

const clamp = (value: number) => Math.min(100, Math.max(0, value));

const stopEvent = (event: PointerEvent) => event.stopPropagation();

interface LiveStroke {
  points: Point[];
  // Width in percent of the photo width.
  size: number;
}

export const WallCanvas = ({
  imageUrl,
  imageWidth,
  imageHeight,
  walls,
  segments,
  showAreas,
  selectedId,
  tool,
  draft,
  brushSize,
  view,
  onAddDraftPoint,
  onCloseDraft,
  onStroke,
  onErase,
  onMovePoint,
  onInsertPoint,
  onSelectWall,
  onPan,
}: WallCanvasProps) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const lastPanRef = useRef<{ x: number; y: number } | null>(null);
  const overlayRef = useRef<HTMLCanvasElement>(null);
  const [liveStroke, setLiveStroke] = useState<LiveStroke | null>(null);
  const overlayScale = Math.min(
    1,
    SEGMENT_OVERLAY_MAX_SIDE / Math.max(imageWidth, imageHeight),
  );
  const segmentCentres = useMemo(
    () =>
      new Map(
        segments.map((segment) => [segment.label, getSegmentCentre(segment)]),
      ),
    [segments],
  );

  // Detected areas and the real area of segment and clipped walls.
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (overlayRef.current)
        drawSegmentOverlay(overlayRef.current, {
          segments,
          walls,
          selectedId,
          showAreas,
        });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [segments, walls, selectedId, showAreas]);
  // Brush strokes use a viewBox with the photo's shape, so widths in percent stay round.
  const ratio = imageHeight / imageWidth;

  const toBrushPath = (stroke: Point[]) =>
    pointsToPath(
      (stroke.length === 1 ? [stroke[0], stroke[0]] : stroke).map((point) => ({
        x: point.x,
        y: point.y * ratio,
      })),
      false,
    );

  // Converts a pointer position to canvas units (0 to 100), whatever the zoom and pan.
  const toPoint = (event: PointerEvent): Point => {
    const rect = layerRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return {
      x: clamp(((event.clientX - rect.left) / rect.width) * 100),
      y: clamp(((event.clientY - rect.top) / rect.height) * 100),
    };
  };

  const handlePointerDown = (event: PointerEvent) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    if (tool === "polygon") onAddDraftPoint(toPoint(event));
    if (tool === "brush" || tool === "eraser") {
      // The brush is measured on the frame, which zoom does not scale. The eraser is measured
      // on the zoomed layer, so it gets finer when zoomed in.
      const target = tool === "brush" ? frameRef : layerRef;
      const width = target.current?.getBoundingClientRect().width ?? 1;
      setLiveStroke({
        points: [toPoint(event)],
        size: (brushSize / width) * 100,
      });
    }
    if (tool === "pan")
      lastPanRef.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerMove = (event: PointerEvent) => {
    if (event.buttons === 0) return;
    if (liveStroke)
      setLiveStroke({
        ...liveStroke,
        points: [...liveStroke.points, toPoint(event)],
      });
    if (tool === "pan" && lastPanRef.current) {
      const rect = frameRef.current?.getBoundingClientRect();
      if (!rect) return;
      onPan(
        ((event.clientX - lastPanRef.current.x) / rect.width) * 100,
        ((event.clientY - lastPanRef.current.y) / rect.height) * 100,
      );
      lastPanRef.current = { x: event.clientX, y: event.clientY };
    }
  };

  const handlePointerUp = () => {
    if (liveStroke) {
      const finish = tool === "eraser" ? onErase : onStroke;
      finish(liveStroke.points, liveStroke.size);
    }
    setLiveStroke(null);
    lastPanRef.current = null;
  };

  const handleCornerMove = (event: PointerEvent, id: string, index: number) => {
    if (event.buttons === 0) return;
    onMovePoint(id, index, toPoint(event));
  };

  const selectedWall = walls.find((wall) => wall.id === selectedId);
  const showHandles =
    tool === "polygon" &&
    draft.length === 0 &&
    selectedWall?.kind === "polygon" &&
    !selectedWall.isHidden;

  return (
    <div
      ref={frameRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={getPhotoFrameStyle(imageWidth, imageHeight)}
      className={`relative mx-auto touch-none overflow-hidden rounded-2xl bg-linen select-none ${CURSORS[tool]}`}
    >
      <div
        ref={layerRef}
        style={{
          transform: `translate(${view.panX}%, ${view.panY}%) scale(${view.zoom})`,
        }}
        className="absolute inset-0 origin-center"
      >
        <img
          src={imageUrl}
          alt="Your room photo"
          crossOrigin="anonymous"
          draggable={false}
          className="absolute inset-0 size-full object-fill"
        />
        <canvas
          ref={overlayRef}
          width={Math.round(imageWidth * overlayScale)}
          height={Math.round(imageHeight * overlayScale)}
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full"
        />
        <svg
          viewBox={`0 0 100 ${100 * ratio}`}
          preserveAspectRatio="none"
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full"
        >
          {walls
            // Clipped and erased brush walls are shown by the overlay instead.
            .filter(
              (wall) =>
                !wall.isHidden &&
                wall.kind === "brush" &&
                !wall.label &&
                !isErased(wall),
            )
            .map((wall) =>
              wall.strokes.map((stroke, index) => (
                <path
                  key={`${wall.id}-${index}`}
                  d={toBrushPath(stroke)}
                  strokeWidth={wall.brushSize}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`fill-none ${wall.id === selectedId ? "stroke-brand-500/40" : "stroke-clay-400/35"}`}
                />
              )),
            )}
          {liveStroke && (
            <path
              d={toBrushPath(liveStroke.points)}
              strokeWidth={liveStroke.size}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`fill-none ${tool === "eraser" ? "stroke-white/60" : "stroke-brand-500/40"}`}
            />
          )}
        </svg>
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full"
        >
          {walls
            .filter((wall) => !wall.isHidden && wall.kind === "polygon")
            .map((wall) => (
              <path
                key={wall.id}
                d={pointsToPath(wall.points, true)}
                vectorEffect="non-scaling-stroke"
                strokeWidth={2}
                className={`${
                  wall.id === selectedId
                    ? "fill-brand-500/35 stroke-brand-600 text-brand-600"
                    : "fill-clay-400/30 stroke-clay-600 text-clay-600"
                } ${wall.label || isErased(wall) ? "fill-transparent!" : ""}`}
              />
            ))}
          {draft.length > 1 && (
            <path
              d={pointsToPath(draft, false)}
              vectorEffect="non-scaling-stroke"
              strokeWidth={2}
              strokeDasharray="6 4"
              className="fill-none stroke-clay-600"
            />
          )}
        </svg>
        {walls
          .filter((wall) => !wall.isHidden)
          .map((wall) => {
            const centre =
              wall.kind === "segment"
                ? (segmentCentres.get(wall.label ?? "") ?? { x: 50, y: 50 })
                : getWallCentre(wall);
            return (
              <button
                key={wall.id}
                type="button"
                onPointerDown={stopEvent}
                onClick={() => onSelectWall(wall.id)}
                style={{
                  left: `${centre.x}%`,
                  top: `${centre.y}%`,
                  transform: `translate(-50%, -50%) scale(${1 / view.zoom})`,
                }}
                className={`absolute cursor-pointer rounded-lg px-2.5 py-1 text-body-sm font-bold focus-visible:shadow-ring focus-visible:outline-none ${
                  wall.id === selectedId
                    ? "bg-brand-600 text-white"
                    : "bg-butter text-butter-ink"
                }`}
              >
                {wall.name}
              </button>
            );
          })}
        {showHandles &&
          selectedWall.points.map((point, index) => {
            const next =
              selectedWall.points[(index + 1) % selectedWall.points.length];
            const middle = {
              x: (point.x + next.x) / 2,
              y: (point.y + next.y) / 2,
            };
            return (
              <div key={index}>
                <span
                  role="button"
                  tabIndex={0}
                  aria-label={`Move corner ${index + 1}`}
                  onPointerDown={(event) => {
                    stopEvent(event);
                    event.currentTarget.setPointerCapture(event.pointerId);
                  }}
                  onPointerMove={(event) =>
                    handleCornerMove(event, selectedWall.id, index)
                  }
                  style={{
                    left: `${point.x}%`,
                    top: `${point.y}%`,
                    width: POINT_TOUCH_PX,
                    height: POINT_TOUCH_PX,
                    transform: `translate(-50%, -50%) scale(${1 / view.zoom})`,
                  }}
                  className="absolute flex cursor-move items-center justify-center"
                >
                  <span
                    style={{
                      width: POINT_VISIBLE_PX,
                      height: POINT_VISIBLE_PX,
                    }}
                    className="rounded-full bg-white shadow-[inset_0_0_0_3px_var(--color-brand-600)]"
                  />
                </span>
                <span
                  role="button"
                  tabIndex={0}
                  aria-label={`Add a point after corner ${index + 1}`}
                  onPointerDown={stopEvent}
                  onClick={() => onInsertPoint(selectedWall.id, index, middle)}
                  style={{
                    left: `${middle.x}%`,
                    top: `${middle.y}%`,
                    transform: `translate(-50%, -50%) scale(${1 / view.zoom})`,
                  }}
                  className="absolute size-3.5 cursor-copy rounded-full bg-brand-200 shadow-[inset_0_0_0_2px_var(--color-brand-600)]"
                />
              </div>
            );
          })}
        {draft.map((point, index) => {
          const isClosing = index === 0 && draft.length >= MIN_POLYGON_POINTS;
          return (
            <span
              key={index}
              role={isClosing ? "button" : undefined}
              aria-label={isClosing ? "Close shape" : undefined}
              onPointerDown={isClosing ? stopEvent : undefined}
              onClick={isClosing ? onCloseDraft : undefined}
              style={{
                left: `${point.x}%`,
                top: `${point.y}%`,
                width: POINT_VISIBLE_PX,
                height: POINT_VISIBLE_PX,
                transform: `translate(-50%, -50%) scale(${1 / view.zoom})`,
              }}
              className={`absolute rounded-full ${
                isClosing
                  ? "cursor-pointer bg-clay-500 shadow-[0_0_0_4px_rgb(255_255_255/0.8)]"
                  : "pointer-events-none bg-white shadow-[inset_0_0_0_3px_var(--color-clay-600)]"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
};
