import type { Colour, PaintTrial, Pattern, Wall } from "@shared";

import type { PatternTile, PreparedPhoto, Segment } from "@/types";
import { getFinishSheen, getWallColour, getWallSettings } from "./paint.util";
import {
  getLuminance,
  getMeanLuminance,
  getWallMask,
  paintWall,
  separateMasks,
} from "./paintEngine.util";
import { createPatternSampler } from "./patternEngine.util";

// Reads the photo's pixels and builds the wall masks, at `maxSide` on the longest side.
export const preparePhoto = (
  image: HTMLImageElement,
  walls: Wall[],
  segments: Segment[] | undefined,
  maxSide: number,
): PreparedPhoto => {
  const scale = Math.min(
    1,
    maxSide / Math.max(image.naturalWidth, image.naturalHeight),
  );
  const width = Math.round(image.naturalWidth * scale);
  const height = Math.round(image.naturalHeight * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("No canvas");
  context.drawImage(image, 0, 0, width, height);
  const base = context.getImageData(0, 0, width, height).data;
  const lum = getLuminance(base);
  const { separated, coverage } = separateMasks(
    walls.map((wall) => getWallMask(wall, width, height, segments)),
    width * height,
  );
  return {
    width,
    height,
    base,
    lum,
    mean: getMeanLuminance(lum, coverage),
    walls: walls.map((wall, index) => ({
      id: wall.id,
      mask: separated[index],
    })),
  };
};

// The photo with the trial's paint and patterns on it. A pattern that cannot be drawn
// yet (no tile, or a motif without a known colour) leaves plain paint.
export const drawTrial = (
  prepared: PreparedPhoto,
  trial: PaintTrial,
  colours: Colour[],
  patterns: Pattern[],
  tiles: Map<string, PatternTile>,
) => {
  const { width, height, lum, mean } = prepared;
  const out = new Uint8ClampedArray(prepared.base);

  const getPattern = (wallId: string) => {
    const placed = trial.wallPatterns?.[wallId];
    const pattern = patterns.find((item) => item.id === placed?.patternId);
    const tile = pattern && tiles.get(pattern.imageUrl);
    if (!placed || !pattern || !tile) return;
    const printHex =
      pattern.kind === "motif"
        ? colours.find((colour) => colour.id === placed.colourId)?.hex
        : undefined;
    if (pattern.kind === "motif" && !printHex) return;
    return {
      sample: createPatternSampler(tile, placed, width, height),
      width,
      printHex,
    };
  };

  prepared.walls.forEach(({ id, mask }) => {
    const colour = getWallColour(colours, trial, id);
    if (!colour) return;
    const { opacity, brightness, finish } = getWallSettings(trial, id);
    paintWall(
      out,
      lum,
      mask,
      mean,
      {
        hex: colour.hex,
        opacity,
        brightness,
        sheen: getFinishSheen(finish),
      },
      getPattern(id),
    );
  });
  return new ImageData(out, width, height);
};
