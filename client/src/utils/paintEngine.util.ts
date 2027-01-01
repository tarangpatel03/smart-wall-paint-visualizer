import type { EraseStroke, Point, Wall } from "@shared";

import type { PaintPattern, PaintSettings, Segment } from "@/types";

// Paint may darken or lighten a pixel by this much of the wall's average light.
const SHADE_MIN = 0.4;
const SHADE_MAX = 1.6;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const hexToChannels = (hex: string): [number, number, number] => {
  const value = parseInt(hex.replace("#", ""), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
};

// Brightness of every pixel, 0 to 255. `data` is RGBA from getImageData.
export const getLuminance = (data: Uint8ClampedArray) => {
  const lum = new Float32Array(data.length / 4);
  for (let i = 0; i < lum.length; i++) {
    lum[i] =
      0.2126 * data[i * 4] +
      0.7152 * data[i * 4 + 1] +
      0.0722 * data[i * 4 + 2];
  }
  return lum;
};

// Draws a detected class's mask stretched over the whole canvas (edges already snapped to the photo in the worker).
const drawSegment = (context: CanvasRenderingContext2D, segment: Segment) => {
  const source = document.createElement("canvas");
  source.width = segment.width;
  source.height = segment.height;
  const sourceContext = source.getContext("2d");
  if (!sourceContext) return;
  const rgba = new Uint8ClampedArray(segment.mask.length * 4);
  for (let i = 0; i < segment.mask.length; i++)
    rgba[i * 4 + 3] = segment.mask[i];
  sourceContext.putImageData(
    new ImageData(rgba, segment.width, segment.height),
    0,
    0,
  );
  context.drawImage(source, 0, 0, context.canvas.width, context.canvas.height);
};

// The wall's own shape followed by the shapes merged into it, each as a wall of its own.
export const getWallShapes = (wall: Wall): Wall[] => [
  { ...wall, parts: undefined },
  ...(wall.parts ?? []).map((part) => ({
    ...wall,
    ...part,
    erased: part.erased,
    parts: undefined,
  })),
];

// Coverage of one shape, 0 to 255 per pixel. The canvas antialiases, so edges are soft.
// A segment shape covers its detected class; a class the model did not find paints nothing.
// Polygon and brush shapes cover exactly what was drawn.
const getShapeMask = (
  wall: Wall,
  width: number,
  height: number,
  segments: Segment[] = [],
) => {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return new Uint8ClampedArray(width * height);

  const toX = (x: number) => (x / 100) * width;
  const toY = (y: number) => (y / 100) * height;

  context.fillStyle = "#000";
  context.strokeStyle = "#000";
  const drawPath = (points: Point[], size: number) => {
    if (points.length === 0) return;
    context.lineWidth = (size / 100) * width;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.beginPath();
    context.moveTo(toX(points[0].x), toY(points[0].y));
    // A single tap is a dot: draw a zero-length line so the round cap shows.
    if (points.length === 1) context.lineTo(toX(points[0].x), toY(points[0].y));
    points
      .slice(1)
      .forEach((point) => context.lineTo(toX(point.x), toY(point.y)));
    context.stroke();
  };
  const erase = (isDue: (stroke: EraseStroke) => boolean) => {
    context.globalCompositeOperation = "destination-out";
    wall.erased
      ?.filter(isDue)
      .forEach((stroke) => drawPath(stroke.points, stroke.size));
    context.globalCompositeOperation = "source-over";
  };

  if (wall.kind === "segment") {
    const segment = segments.find((item) => item.label === wall.label);
    if (segment) drawSegment(context, segment);
    erase(() => true);
  } else if (wall.kind === "polygon") {
    context.beginPath();
    wall.points.forEach((point, index) =>
      index === 0
        ? context.moveTo(toX(point.x), toY(point.y))
        : context.lineTo(toX(point.x), toY(point.y)),
    );
    context.closePath();
    context.fill();
    erase(() => true);
  } else {
    // In the order they were made, so a later stroke paints over an erased spot.
    wall.strokes.forEach((stroke, index) => {
      erase((item) => item.strokeCount === index);
      drawPath(stroke, wall.brushSize);
    });
    erase((item) => item.strokeCount >= wall.strokes.length);
  }
  const rgba = context.getImageData(0, 0, width, height).data;
  const mask = new Uint8ClampedArray(width * height);
  for (let i = 0; i < mask.length; i++) mask[i] = rgba[i * 4 + 3];
  return mask;
};

// Coverage of one wall: all of its shapes together.
export const getWallMask = (
  wall: Wall,
  width: number,
  height: number,
  segments: Segment[] = [],
) => {
  const [first, ...rest] = getWallShapes(wall).map((shape) =>
    getShapeMask(shape, width, height, segments),
  );
  rest.forEach((mask) =>
    mask.forEach((value, i) => {
      first[i] = Math.max(first[i], value);
    }),
  );
  return first;
};

// Gives every pixel to the first wall that covers it, so a later wall only gets what is new.
// `coverage` is all the walls together.
export const separateMasks = (masks: Uint8ClampedArray[], size: number) => {
  const coverage = new Uint8ClampedArray(size);
  const separated = new Array<Uint8ClampedArray>(masks.length);
  for (let wall = 0; wall < masks.length; wall++) {
    const own = new Uint8ClampedArray(size);
    for (let i = 0; i < size; i++) {
      // A negative difference is clamped to 0 by the array.
      own[i] = masks[wall][i] - coverage[i];
      coverage[i] = Math.max(coverage[i], masks[wall][i]);
    }
    separated[wall] = own;
  }
  return { separated, coverage };
};

// Average brightness of an area, weighted by coverage. 1 when nothing is covered.
export const getMeanLuminance = (
  lum: Float32Array,
  mask: Uint8ClampedArray,
) => {
  let sum = 0;
  let weight = 0;
  for (let i = 0; i < mask.length; i++) {
    sum += lum[i] * mask[i];
    weight += mask[i];
  }
  return weight === 0 ? 1 : Math.max(1, sum / weight);
};

// Paints one wall into `out` (RGBA, starts as a copy of the photo). Each pixel keeps its
// light and shadow: the colour is scaled by how bright the pixel is next to `mean`, the average
// of all walls, so a small wall in shadow stays shaded like its surroundings.
// A pattern is mixed into the colour first, so it is shaded the same way.
export const paintWall = (
  out: Uint8ClampedArray,
  lum: Float32Array,
  mask: Uint8ClampedArray,
  mean: number,
  settings: PaintSettings,
  pattern?: PaintPattern,
) => {
  const paint = hexToChannels(settings.hex);
  const print = pattern?.printHex ? hexToChannels(pattern.printHex) : null;
  const tile = [0, 0, 0, 0];
  const colour: number[] = [...paint];
  const target = settings.brightness >= 0 ? 255 : 0;
  const mix = Math.abs(settings.brightness) / 100;
  const opacity = settings.opacity / 100;

  for (let i = 0; i < mask.length; i++) {
    if (mask[i] === 0) continue;
    const shade = clamp(lum[i] / mean, SHADE_MIN, SHADE_MAX);
    const highlight =
      lum[i] > mean
        ? (settings.sheen * 255 * (lum[i] - mean)) / Math.max(1, 255 - mean)
        : 0;
    const amount = opacity * (mask[i] / 255);
    const offset = i * 4;
    if (pattern) {
      pattern.sample(i % pattern.width, Math.floor(i / pattern.width), tile);
      // Where the tile is transparent the paint shows.
      for (let c = 0; c < 3; c++)
        colour[c] =
          paint[c] + (((print ?? tile)[c] - paint[c]) * tile[3]) / 255;
    }
    colour.forEach((channel, index) => {
      const painted = channel * shade * (1 - mix) + target * mix + highlight;
      out[offset + index] += (painted - out[offset + index]) * amount;
    });
  }
};
