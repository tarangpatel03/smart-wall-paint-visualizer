import type { PaintTrial, PatternStyle } from "@shared";

import type { ColourListFilter, PaintStatus } from "@/types";
import { LIBRARY_BRANDS } from "./library.constant";

export const MAX_TRIALS = 4;

export const OPACITY_MIN = 20;

export const OPACITY_MAX = 100;

export const OPACITY_DEFAULT = 85;

export const BRIGHTNESS_MIN = -20;

export const BRIGHTNESS_MAX = 20;

export const BRIGHTNESS_DEFAULT = 0;

export const BRAND_ALL = "All brands";

export const PAINT_BRANDS = [BRAND_ALL, ...LIBRARY_BRANDS];

export const PAINT_FAVOURITE_ERROR = "Couldn't update favourites. Try again.";

// Swatches shown on an open wall card.
export const PAINT_QUICK_COLOURS = 6;

// The photo is painted at this size on its longest side.
export const PAINT_MAX_SIDE = 1600;

// With a pattern, a smaller picture is painted first while settings are changing.
export const PAINT_DRAFT_SIDE = 800;

// Quiet time before the full-size picture is painted.
export const PAINT_SETTLE_MS = 200;

// A pattern tile is read at this size on its longest side.
export const PATTERN_TILE_PIXELS = 256;

// Tile width at size 100, in percent of the photo width.
export const PATTERN_TILE_PERCENT = 12;

export const COLOUR_LIST_FILTERS: { value: ColourListFilter; label: string }[] =
  [
    { value: "all", label: "Colours" },
    { value: "favourites", label: "Favourites" },
  ];

export const PATTERN_STYLE_ALL = "All styles";

export const PATTERN_STYLE_OPTIONS: (
  typeof PATTERN_STYLE_ALL | PatternStyle
)[] = [
  PATTERN_STYLE_ALL,
  "Floral",
  "Geometric",
  "Stripes",
  "Texture",
  "Damask",
  "Kids",
];

export const PATTERN_LIST_FILTERS: {
  value: ColourListFilter;
  label: string;
}[] = [
  { value: "all", label: "All" },
  { value: "favourites", label: "Favourites" },
];

// Arrow key moves of a pattern corner, in percent of the photo. The large one is with Shift.
export const CORNER_STEP = 0.5;

export const CORNER_STEP_LARGE = 5;

export const PATTERN_SIZE_MIN = 50;

export const PATTERN_SIZE_MAX = 200;

export const PATTERN_ROTATION_MIN = -180;

export const PATTERN_ROTATION_MAX = 180;

export const PATTERN_SIZE_DEFAULT = 100;

export const PATTERN_ROTATION_DEFAULT = 0;

export const createTrial = (
  number: number,
  colourId: string,
  selectedWallId: string,
): PaintTrial => ({
  id: `trial-${number}-${Date.now()}`,
  name: `Trial ${number}`,
  colourId,
  wallColourIds: {},
  isDualTone: true,
  selectedWallId,
  opacity: OPACITY_DEFAULT,
  brightness: BRIGHTNESS_DEFAULT,
  finish: "Matte",
});

export const PAINT_TOAST_MESSAGES: Record<
  Exclude<PaintStatus, "idle">,
  string
> = {
  saving: "Saving your design…",
  saved: "Design saved to your dashboard",
  saveFailed: "Couldn't save your design. Try again.",
  downloaded: "Image downloaded",
  downloadFailed: "Couldn't download the image. Try again.",
};

export const LIGHTING_NOTE =
  "Colours may look different in your room. Lighting and your screen change how paint appears, so test a sample first.";
