import type { Point, Wall } from "@shared";

import { SEGMENT_AREA_COLOURS, SEGMENT_NAMES } from "@/constants";
import type { Segment } from "@/types";
import { getWallMask } from "./paintEngine.util";
import { isErased } from "./wall.util";

const OVERLAY_OPACITY = 0.4;

export const getSegmentName = (label: string) =>
  SEGMENT_NAMES[label] ?? label.charAt(0).toUpperCase() + label.slice(1);

// Centre of the class's pixels in percent; samples every 4th pixel each way.
export const getSegmentCentre = (segment: Segment): Point => {
  let sumX = 0;
  let sumY = 0;
  let count = 0;
  for (let y = 0; y < segment.height; y += 4)
    for (let x = 0; x < segment.width; x += 4)
      if (segment.mask[y * segment.width + x] > 127) {
        sumX += x;
        sumY += y;
        count += 1;
      }
  if (count === 0) return { x: 50, y: 50 };
  return {
    x: (sumX / count / segment.width) * 100,
    y: (sumY / count / segment.height) * 100,
  };
};

// Draws a 0 to 255 mask in one colour, stretched over the whole canvas.
const tintMask = (
  context: CanvasRenderingContext2D,
  mask: Uint8ClampedArray,
  width: number,
  height: number,
  colour: string,
) => {
  const source = document.createElement("canvas");
  source.width = width;
  source.height = height;
  const sourceContext = source.getContext("2d");
  if (!sourceContext) return;
  const rgba = new Uint8ClampedArray(mask.length * 4);
  for (let i = 0; i < mask.length; i++) rgba[i * 4 + 3] = mask[i];
  sourceContext.putImageData(new ImageData(rgba, width, height), 0, 0);
  sourceContext.globalCompositeOperation = "source-in";
  sourceContext.fillStyle = colour;
  sourceContext.fillRect(0, 0, width, height);
  context.drawImage(source, 0, 0, context.canvas.width, context.canvas.height);
};

interface SegmentOverlayOptions {
  segments: Segment[];
  walls: Wall[];
  selectedId: string | null;
  showAreas: boolean;
}

// Wall page overlay: every detected class (when shown), then the real area of segment, clipped
// and erased walls.
export const drawSegmentOverlay = (
  canvas: HTMLCanvasElement,
  { segments, walls, selectedId, showAreas }: SegmentOverlayOptions,
) => {
  const context = canvas.getContext("2d");
  if (!context) return;
  const { width, height } = canvas;
  context.clearRect(0, 0, width, height);
  context.globalAlpha = OVERLAY_OPACITY;

  if (showAreas)
    segments.forEach((segment, index) =>
      tintMask(
        context,
        segment.mask,
        segment.width,
        segment.height,
        SEGMENT_AREA_COLOURS[index % SEGMENT_AREA_COLOURS.length],
      ),
    );

  const styles = getComputedStyle(canvas);
  walls
    .filter(
      (wall) =>
        !wall.isHidden &&
        (wall.kind === "segment" || wall.label || isErased(wall)),
    )
    .forEach((wall) =>
      tintMask(
        context,
        getWallMask(wall, width, height, segments),
        width,
        height,
        styles.getPropertyValue(
          wall.id === selectedId ? "--color-brand-500" : "--color-clay-400",
        ),
      ),
    );
  context.globalAlpha = 1;
};
