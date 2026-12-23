import type { Wall } from "@shared";

import type { PaintSettings, Segment } from "@/types";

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

// Draws a detected class's mask stretched over the whole canvas, softened so the model's stepped edges blend.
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
  context.filter = "blur(1px)";
  context.drawImage(source, 0, 0, context.canvas.width, context.canvas.height);
  context.filter = "none";
};

// Coverage of one wall, 0 to 255 per pixel. The canvas antialiases, so edges are soft.
// A segment wall covers its detected class; a polygon or brush wall with a label keeps only that class's pixels.
// A class the model did not find paints nothing for a segment wall and leaves other walls unclipped.
export const getWallMask = (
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
  const segment = segments.find((item) => item.label === wall.label);
  if (wall.kind === "segment") {
    if (segment) drawSegment(context, segment);
  } else if (wall.kind === "polygon") {
    context.beginPath();
    wall.points.forEach((point, index) =>
      index === 0
        ? context.moveTo(toX(point.x), toY(point.y))
        : context.lineTo(toX(point.x), toY(point.y)),
    );
    context.closePath();
    context.fill();
  } else {
    context.lineWidth = (wall.brushSize / 100) * width;
    context.lineCap = "round";
    context.lineJoin = "round";
    wall.strokes.forEach((stroke) => {
      if (stroke.length === 0) return;
      context.beginPath();
      context.moveTo(toX(stroke[0].x), toY(stroke[0].y));
      // A single tap is a dot: draw a zero-length line so the round cap shows.
      if (stroke.length === 1)
        context.lineTo(toX(stroke[0].x), toY(stroke[0].y));
      stroke
        .slice(1)
        .forEach((point) => context.lineTo(toX(point.x), toY(point.y)));
      context.stroke();
    });
  }
  if (wall.kind !== "segment" && segment) {
    context.globalCompositeOperation = "destination-in";
    drawSegment(context, segment);
  }

  const rgba = context.getImageData(0, 0, width, height).data;
  const mask = new Uint8ClampedArray(width * height);
  for (let i = 0; i < mask.length; i++) mask[i] = rgba[i * 4 + 3];
  return mask;
};

// Average brightness of the wall, weighted by coverage. 1 when nothing is covered.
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
// light and shadow: the colour is scaled by how bright the pixel is next to the wall's average.
export const paintWall = (
  out: Uint8ClampedArray,
  lum: Float32Array,
  mask: Uint8ClampedArray,
  mean: number,
  settings: PaintSettings,
) => {
  const [r, g, b] = hexToChannels(settings.hex);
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
    [r, g, b].forEach((channel, index) => {
      const painted = channel * shade * (1 - mix) + target * mix + highlight;
      out[offset + index] += (painted - out[offset + index]) * amount;
    });
  }
};
