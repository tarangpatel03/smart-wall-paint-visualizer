import type { WallPattern } from "@shared";

import { PATTERN_TILE_PERCENT, PATTERN_TILE_PIXELS } from "@/constants";
import type { PatternTile } from "@/types";

// The tile and its halved copies down to one pixel, for smooth sampling when drawn small.
const buildLevels = (image: HTMLImageElement): PatternTile["levels"] => {
  const scale =
    PATTERN_TILE_PIXELS / Math.max(image.naturalWidth, image.naturalHeight);
  let width = Math.max(1, Math.round(image.naturalWidth * scale));
  let height = Math.max(1, Math.round(image.naturalHeight * scale));
  let source: CanvasImageSource = image;
  const levels: PatternTile["levels"] = [];

  for (;;) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("No canvas");
    context.drawImage(source, 0, 0, width, height);
    const { data } = context.getImageData(0, 0, width, height);
    levels.push({ width, height, data });
    if (width === 1 && height === 1) return levels;
    source = canvas;
    width = Math.max(1, Math.round(width / 2));
    height = Math.max(1, Math.round(height / 2));
  }
};

export const loadPatternTile = (url: string) =>
  new Promise<PatternTile>((resolve, reject) => {
    const image = new Image();
    // Needed to read the pixels back from a tile on another domain.
    image.crossOrigin = "anonymous";
    image.onload = () => {
      try {
        resolve({ levels: buildLevels(image) });
      } catch (error) {
        reject(error);
      }
    };
    image.onerror = () => reject(new Error("Pattern failed to load"));
    image.src = url;
  });

// Adds one bilinear, wrapped-around sample of a level to `out`. `s` and `t` are in tiles.
// Colours are not premultiplied: tiles are either opaque or used for their alpha only.
const addSample = (
  level: PatternTile["levels"][number],
  s: number,
  t: number,
  weight: number,
  out: number[],
) => {
  const { width, height, data } = level;
  const x = s * width - 0.5;
  const y = t * height - 0.5;
  const left = Math.floor(x);
  const top = Math.floor(y);
  const fx = x - left;
  const fy = y - top;
  const x0 = ((left % width) + width) % width;
  const y0 = ((top % height) + height) % height;
  const x1 = (x0 + 1) % width;
  const y1 = (y0 + 1) % height;
  const topLeft = (y0 * width + x0) * 4;
  const topRight = (y0 * width + x1) * 4;
  const bottomLeft = (y1 * width + x0) * 4;
  const bottomRight = (y1 * width + x1) * 4;

  for (let c = 0; c < 4; c++) {
    const upper = data[topLeft + c] * (1 - fx) + data[topRight + c] * fx;
    const lower = data[bottomLeft + c] * (1 - fx) + data[bottomRight + c] * fx;
    out[c] += (upper * (1 - fy) + lower * fy) * weight;
  }
};

// Returns a function that writes the pattern's RGBA at a canvas pixel into `out`.
// The four corners put the tile on the wall's plane, so it shrinks with distance.
export const createPatternSampler = (
  tile: PatternTile,
  placement: Pick<WallPattern, "corners" | "size" | "rotation">,
  width: number,
  height: number,
) => {
  const [p0, p1, p2, p3] = placement.corners.map((point) => ({
    x: (point.x / 100) * width,
    y: (point.y / 100) * height,
  }));

  // Homography from the unit square to the corners, then inverted.
  const dx1 = p1.x - p2.x;
  const dx2 = p3.x - p2.x;
  const dx3 = p0.x - p1.x + p2.x - p3.x;
  const dy1 = p1.y - p2.y;
  const dy2 = p3.y - p2.y;
  const dy3 = p0.y - p1.y + p2.y - p3.y;
  const cross = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / cross;
  const h = (dx1 * dy3 - dx3 * dy1) / cross;
  const a = p1.x - p0.x + g * p1.x;
  const b = p3.x - p0.x + h * p3.x;
  const c = p0.x;
  const d = p1.y - p0.y + g * p1.y;
  const e = p3.y - p0.y + h * p3.y;
  const f = p0.y;
  const inverse = [
    e - f * h,
    c * h - b,
    b * f - c * e,
    f * g - d,
    a - c * g,
    c * d - a * f,
    d * h - e * g,
    b * g - a * h,
    a * e - b * d,
  ];
  const det = a * inverse[0] + b * inverse[3] + c * inverse[6];
  const isFlat = !Number.isFinite(det) || Math.abs(det) < 1e-6;

  // shortcut: wall proportions come from the quad's edge lengths, not true 3D;
  // the size control covers it, recover the camera if tiles look stretched.
  const wallWidth =
    (Math.hypot(p1.x - p0.x, p1.y - p0.y) +
      Math.hypot(p2.x - p3.x, p2.y - p3.y)) /
    2;
  const wallHeight =
    (Math.hypot(p3.x - p0.x, p3.y - p0.y) +
      Math.hypot(p2.x - p1.x, p2.y - p1.y)) /
    2;

  const { levels } = tile;
  const [base] = levels;
  const tileWidth =
    (PATTERN_TILE_PERCENT / 100) * width * (placement.size / 100);
  const tileHeight = tileWidth * (base.height / base.width);
  const angle = (placement.rotation * Math.PI) / 180;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const here = { s: 0, t: 0 };
  const right = { s: 0, t: 0 };
  const below = { s: 0, t: 0 };

  // Canvas position to tile position. False when the pixel is beyond the wall's horizon.
  const project = (x: number, y: number, target: typeof here) => {
    const w = inverse[6] * x + inverse[7] * y + inverse[8];
    if (!(w * det > 0)) return false;
    const u = (inverse[0] * x + inverse[1] * y + inverse[2]) / w;
    const v = (inverse[3] * x + inverse[4] * y + inverse[5]) / w;
    // Rotated about the middle of the wall.
    const qx = (u - 0.5) * wallWidth;
    const qy = (v - 0.5) * wallHeight;
    target.s = (qx * cos + qy * sin) / tileWidth;
    target.t = (qy * cos - qx * sin) / tileHeight;
    return true;
  };

  const texels = (next: typeof here) =>
    Math.hypot((next.s - here.s) * base.width, (next.t - here.t) * base.height);

  return (x: number, y: number, out: number[]) => {
    out[0] = out[1] = out[2] = out[3] = 0;
    if (isFlat || !project(x + 0.5, y + 0.5, here)) return;

    // Tile pixels covered by one canvas pixel decide which halved copies to read.
    const footprint =
      project(x + 1.5, y + 0.5, right) && project(x + 0.5, y + 1.5, below)
        ? Math.max(texels(right), texels(below))
        : PATTERN_TILE_PIXELS;
    const detail = Math.min(
      levels.length - 1,
      Math.max(0, Math.log2(footprint)),
    );
    const index = Math.floor(detail);
    const blend = detail - index;
    addSample(levels[index], here.s, here.t, 1 - blend, out);
    if (blend > 0) addSample(levels[index + 1], here.s, here.t, blend, out);
  };
};
