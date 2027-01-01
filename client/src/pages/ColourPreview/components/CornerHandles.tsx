import { useRef } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import type { Point, WallPattern } from "@shared";

import { CORNER_STEP, CORNER_STEP_LARGE } from "@/constants";
import { moveCorner, pointsToPath } from "@/utils";

export interface CornerHandlesProps {
  corners: WallPattern["corners"];
  // Zoom of the photo, so the handles keep their size.
  zoom: number;
  onChange: (corners: WallPattern["corners"]) => void;
}

const CORNER_NAMES = ["Top left", "Top right", "Bottom right", "Bottom left"];

const ARROWS: Record<string, Point> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
};

// The pattern's 4 corners on the photo, moved by dragging or with the arrow keys.
export const CornerHandles = ({
  corners,
  zoom,
  onChange,
}: CornerHandlesProps) => {
  const layerRef = useRef<HTMLDivElement>(null);
  // Where the pointer grabbed the handle, measured from its corner.
  const grabRef = useRef<Point | null>(null);

  const toPercent = (event: PointerEvent): Point | null => {
    const rect = layerRef.current?.getBoundingClientRect();
    if (!rect) return null;
    return {
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    };
  };

  const handlePointerDown = (
    event: PointerEvent<HTMLButtonElement>,
    corner: Point,
  ) => {
    const pointer = toPercent(event);
    if (!pointer) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    grabRef.current = { x: pointer.x - corner.x, y: pointer.y - corner.y };
  };

  const handlePointerMove = (event: PointerEvent, index: number) => {
    const grab = grabRef.current;
    const pointer = toPercent(event);
    if (!grab || !pointer) return;
    onChange(
      moveCorner(corners, index, {
        x: pointer.x - grab.x,
        y: pointer.y - grab.y,
      }),
    );
  };

  const stopDrag = () => {
    grabRef.current = null;
  };

  const handleKeyDown = (event: KeyboardEvent, index: number) => {
    const arrow = ARROWS[event.key];
    if (!arrow) return;
    event.preventDefault();
    const step = event.shiftKey ? CORNER_STEP_LARGE : CORNER_STEP;
    onChange(
      moveCorner(corners, index, {
        x: corners[index].x + arrow.x * step,
        y: corners[index].y + arrow.y * step,
      }),
    );
  };

  return (
    <div ref={layerRef} className="pointer-events-none absolute inset-0">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
        className="absolute inset-0 size-full"
      >
        <path
          d={pointsToPath(corners, true)}
          vectorEffect="non-scaling-stroke"
          strokeWidth={2}
          strokeDasharray="6 4"
          className="fill-none stroke-brand-600"
        />
      </svg>
      {corners.map((corner, index) => (
        <button
          key={CORNER_NAMES[index]}
          type="button"
          aria-label={`${CORNER_NAMES[index]} pattern corner. Move with the arrow keys.`}
          onPointerDown={(event) => handlePointerDown(event, corner)}
          onPointerMove={(event) => handlePointerMove(event, index)}
          onPointerUp={stopDrag}
          onPointerCancel={stopDrag}
          onKeyDown={(event) => handleKeyDown(event, index)}
          // Shifted by its own size in step with the position, so it never leaves the photo.
          style={{
            left: `${corner.x}%`,
            top: `${corner.y}%`,
            transformOrigin: `${corner.x}% ${corner.y}%`,
            transform: `translate(${-corner.x}%, ${-corner.y}%) scale(${1 / zoom})`,
          }}
          className="pointer-events-auto absolute flex size-11 cursor-grab touch-none items-center justify-center rounded-full focus-visible:shadow-ring focus-visible:outline-none active:cursor-grabbing"
        >
          <span
            aria-hidden
            className="size-5 rounded-full border-[3px] border-white bg-brand-600 shadow-md"
          />
        </button>
      ))}
    </div>
  );
};
