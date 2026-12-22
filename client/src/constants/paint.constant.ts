import { FINISHES, SAMPLE_COLOURS } from "./landing.constant";
import type {
  ColourListFilter,
  PaintColour,
  PaintStatus,
  PaintTrial,
} from "@/types";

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

const BRAND_BY_PREFIX: Record<string, string> = {
  SW: "Sherwin-Williams",
  BR: "Behr",
};

export const PAINT_COLOURS: PaintColour[] = SAMPLE_COLOURS.map((colour) => ({
  ...colour,
  brand: BRAND_BY_PREFIX[colour.code.slice(0, 2)],
  finishes: FINISHES.map((finish) => finish.name),
}));

export const PAINT_BRANDS = [BRAND_ALL, ...Object.values(BRAND_BY_PREFIX)];

export const COLOUR_LIST_FILTERS: { value: ColourListFilter; label: string }[] =
  [
    { value: "all", label: "Colours" },
    { value: "favourites", label: "Favourites" },
    { value: "recent", label: "Recently used" },
  ];

export const createTrial = (
  number: number,
  colourId: number,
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
