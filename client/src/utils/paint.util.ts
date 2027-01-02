import type {
  Colour,
  Pattern,
  Point,
  Wall,
  WallPattern,
  PaintTrial,
  WallSettings,
} from "@shared";

import {
  BRAND_ALL,
  ERASE_TEST_WIDTH,
  FINISHES,
  PAINT_QUICK_COLOURS,
  PATTERN_ROTATION_DEFAULT,
  PATTERN_SIZE_DEFAULT,
  PATTERN_STYLE_ALL,
} from "@/constants";
import type {
  ColourListFilter,
  FinishName,
  PaintStatus,
  Segment,
} from "@/types";
import { getWallMask, getWallShapes } from "./paintEngine.util";

export interface PatternQuery {
  style: string;
  list: ColourListFilter;
  favouriteIds: string[];
  // Matches the name.
  search?: string;
}

export interface ColourQuery {
  search: string;
  brand: string;
  list: ColourListFilter;
  favouriteIds: string[];
}

export interface AppliedColour {
  colour: Colour;
  wallNames: string[];
}

// With dual-tone off every wall shares the trial colour. "" is an unpainted wall.
export const getWallColourId = (trial: PaintTrial, wallId: string) =>
  trial.isDualTone
    ? (trial.wallColourIds[wallId] ?? trial.colourId)
    : trial.colourId;

// Colour on one wall. Undefined when unpainted or while the colours are loading.
export const getWallColour = (
  colours: Colour[],
  trial: PaintTrial,
  wallId: string,
) => {
  const id = getWallColourId(trial, wallId);
  return colours.find((colour) => colour.id === id);
};

export const getWallSettings = (
  trial: PaintTrial,
  wallId: string,
): WallSettings =>
  trial.wallSettings?.[wallId] ?? {
    opacity: trial.opacity,
    brightness: trial.brightness,
    finish: trial.finish,
  };

export const getFinishSheen = (name: FinishName) =>
  FINISHES.find((finish) => finish.name === name)?.sheen ?? 0;

// The current colour, then favourites, then the first colours. Hidden ones are never offered.
export const getQuickColours = (
  colours: Colour[],
  current: Colour | undefined,
  favouriteIds: string[],
) => {
  const active = colours.filter((colour) => colour.status === "Active");
  const ordered = [
    ...active.filter((colour) => colour.id === current?.id),
    ...active.filter((colour) => favouriteIds.includes(colour.id)),
    ...active,
  ];
  return [...new Set(ordered)].slice(0, PAINT_QUICK_COLOURS);
};

export const formatBrightness = (brightness: number) =>
  `${brightness > 0 ? "+" : ""}${brightness}`;

export const filterColours = (colours: Colour[], query: ColourQuery) => {
  const search = query.search.trim().toLowerCase();
  const source =
    query.list === "favourites"
      ? colours.filter((colour) => query.favouriteIds.includes(colour.id))
      : colours;
  return source.filter(
    (colour) =>
      (query.brand === BRAND_ALL || colour.brand === query.brand) &&
      (search === "" ||
        colour.name.toLowerCase().includes(search) ||
        colour.code.toLowerCase().includes(search)),
  );
};

// Hidden patterns still paint designs that use them, but cannot be picked.
export const filterPatterns = (patterns: Pattern[], query: PatternQuery) => {
  const search = query.search?.trim().toLowerCase() ?? "";
  return patterns.filter(
    (pattern) =>
      pattern.status === "Active" &&
      (query.list === "all" || query.favouriteIds.includes(pattern.id)) &&
      (query.style === PATTERN_STYLE_ALL || pattern.style === query.style) &&
      pattern.name.toLowerCase().includes(search),
  );
};

const getLightness = (hex: string) => {
  const value = Number.parseInt(hex.slice(1), 16);
  return (
    0.2126 * (value >> 16) +
    0.7152 * ((value >> 8) & 255) +
    0.0722 * (value & 255)
  );
};

// The box around the points, or the whole photo.
const getBox = (points: Point[]): WallPattern["corners"] => {
  const xs = points.map((point) => point.x);
  const ys = points.map((point) => point.y);
  let [left, right] = [Math.min(...xs), Math.max(...xs)];
  let [top, bottom] = [Math.min(...ys), Math.max(...ys)];
  // No points, or a box too thin to hold a pattern.
  if (!(right - left >= 1 && bottom - top >= 1))
    [left, right, top, bottom] = [0, 100, 0, 100];
  return [
    { x: left, y: top },
    { x: right, y: top },
    { x: right, y: bottom },
    { x: left, y: bottom },
  ];
};

// Convex, and in clockwise order: every turn goes the same way.
const isConvex = (corners: WallPattern["corners"]) =>
  corners.every((point, i) => {
    const b = corners[(i + 1) % 4];
    const c = corners[(i + 2) % 4];
    return (b.x - point.x) * (c.y - b.y) - (b.y - point.y) * (c.x - b.x) > 0.5;
  });

// Top left, top right, bottom right, bottom left, as x and y directions.
const CORNER_DIRECTIONS = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
];

// Where a pattern starts. A drawn wall gets the box around it; a detected area has no
// points, so the outermost pixels of its mask are used. `aspect` is height / width.
export const getDefaultCorners = (
  wall: Wall,
  segments: Segment[] | undefined,
  aspect: number,
): WallPattern["corners"] => {
  const shapes = getWallShapes(wall);
  if (!shapes.some((shape) => shape.kind === "segment"))
    return getBox(
      shapes.flatMap((shape) =>
        shape.kind === "polygon" ? shape.points : shape.strokes.flat(),
      ),
    );
  const width = ERASE_TEST_WIDTH;
  const height = Math.round(width * aspect);
  const reaches = CORNER_DIRECTIONS.map(() => -Infinity);
  const found: Point[] = [];
  getWallMask(wall, width, height, segments).forEach((value, i) => {
    if (value <= 127) return;
    const x = i % width;
    const y = Math.floor(i / width);
    CORNER_DIRECTIONS.forEach(([dx, dy], corner) => {
      const reach = dx * x + dy * y;
      if (reach <= reaches[corner]) return;
      reaches[corner] = reach;
      found[corner] = {
        x: (x / (width - 1)) * 100,
        y: (y / (height - 1)) * 100,
      };
    });
  });
  const corners = found as WallPattern["corners"];
  // Nothing found leaves `found` empty; an odd shape can fold the four points.
  return found.length === 4 && isConvex(corners) ? corners : getBox(found);
};

// The corners with one moved inside the photo. A move that would fold the shape is ignored.
export const moveCorner = (
  corners: WallPattern["corners"],
  index: number,
  { x, y }: Point,
): WallPattern["corners"] => {
  const clamp = (value: number) => Math.min(100, Math.max(0, value));
  const next: WallPattern["corners"] = [...corners];
  next[index] = { x: clamp(x), y: clamp(y) };
  return isConvex(next) ? next : corners;
};

// The pattern as it goes on a wall. Changing pattern keeps the wall's placement.
export const createWallPattern = (
  pattern: Pattern,
  defaultCorners: WallPattern["corners"],
  current: WallPattern | undefined,
  colours: Colour[],
  wallHex: string,
): WallPattern => {
  const base = getLightness(wallHex);
  const contrast = (colour: Colour) =>
    Math.abs(getLightness(colour.hex) - base);
  // A motif starts in the colour that stands out most against the wall.
  const colourId =
    current?.colourId ??
    [...colours].sort((a, b) => contrast(b) - contrast(a))[0]?.id;
  return {
    patternId: pattern.id,
    size: current?.size ?? PATTERN_SIZE_DEFAULT,
    rotation: current?.rotation ?? PATTERN_ROTATION_DEFAULT,
    corners: current?.corners ?? defaultCorners,
    // A wallpaper has its own colours, and a leftover one would count as used.
    ...(pattern.kind === "motif" && { colourId }),
  };
};

export const getAppliedColours = (
  colours: Colour[],
  trial: PaintTrial,
  walls: Wall[],
): AppliedColour[] => {
  const applied: AppliedColour[] = [];
  walls.forEach((wall) => {
    const colour = getWallColour(colours, trial, wall.id);
    if (!colour) return;
    const existing = applied.find((item) => item.colour.id === colour.id);
    if (existing) existing.wallNames.push(wall.name);
    else applied.push({ colour, wallNames: [wall.name] });
  });
  return applied;
};

export const getTrialDots = (
  colours: Colour[],
  trial: PaintTrial,
  walls: Wall[],
) => getAppliedColours(colours, trial, walls).map((item) => item.colour.hex);

export const getPaintStatusText = (
  hasChanges: boolean,
  isSaved: boolean,
  status: PaintStatus,
) => {
  if (status === "saving") return "Saving…";
  if (hasChanges) return "Unsaved changes";
  return isSaved ? "All changes saved" : "No changes yet";
};

// Saved trials matched to the walls as they are now, which may have been edited since the save.
export const restoreTrials = (trials: PaintTrial[], walls: Wall[]) => {
  const visible = walls.filter((wall) => !wall.isHidden);
  return trials.map((trial) => ({
    ...trial,
    // Older one-colour designs become a colour per wall.
    isDualTone: true,
    wallColourIds: Object.fromEntries(
      walls.map((wall) => [
        wall.id,
        (trial.isDualTone ? trial.wallColourIds[wall.id] : undefined) ??
          trial.colourId,
      ]),
    ),
    selectedWallId: visible.some((wall) => wall.id === trial.selectedWallId)
      ? trial.selectedWallId
      : (visible[0]?.id ?? ""),
  }));
};
