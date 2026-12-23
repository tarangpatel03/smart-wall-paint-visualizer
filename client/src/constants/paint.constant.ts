import type { ColourListFilter, PaintStatus, PaintTrial } from "@/types";
import { LIBRARY_BRANDS } from "./library.constant";

export const MAX_TRIALS = 4;

export const OPACITY_MIN = 20;

export const OPACITY_MAX = 100;

export const OPACITY_DEFAULT = 85;

export const BRIGHTNESS_MIN = -20;

export const BRIGHTNESS_MAX = 20;

export const BRIGHTNESS_DEFAULT = 0;

export const PREVIEW_LOAD_MS = 900;

export const SAVE_MS = 1200;

export const DOWNLOAD_MS = 900;

export const BRAND_ALL = "All brands";

export const PAINT_BRANDS = [BRAND_ALL, ...LIBRARY_BRANDS];

export const PAINT_FAVOURITE_ERROR = "Couldn't update favourites. Try again.";

export const PAINT_RECENT_MAX = 8;

// The photo is painted at this size on its longest side.
export const PAINT_MAX_SIDE = 1600;

export const COLOUR_LIST_FILTERS: { value: ColourListFilter; label: string }[] =
  [
    { value: "all", label: "Colours" },
    { value: "favourites", label: "Favourites" },
    { value: "recent", label: "Recently used" },
  ];

export const createTrial = (
  number: number,
  colourId: string,
  selectedWallId: string,
): PaintTrial => ({
  id: `trial-${number}-${Date.now()}`,
  name: `Trial ${number}`,
  colourId,
  wallColourIds: {},
  isDualTone: false,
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
  downloaded: "Image downloaded",
};

export const LIGHTING_NOTE =
  "Colours may look different in your room. Lighting and your screen change how paint appears, so test a sample first.";
