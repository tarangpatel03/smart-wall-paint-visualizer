import type { Wall } from "@shared";

import { BRAND_ALL, FINISHES, PAINT_COLOURS } from "@/constants";
import type {
  ColourListFilter,
  PaintColour,
  PaintStatus,
  PaintTrial,
} from "@/types";

export interface ColourQuery {
  search: string;
  brand: string;
  list: ColourListFilter;
  favouriteIds: number[];
  recentIds: number[];
}

export interface AppliedColour {
  colour: PaintColour;
  wallNames: string[];
}

export const getColour = (id: number) =>
  PAINT_COLOURS.find((colour) => colour.id === id) ?? PAINT_COLOURS[0];

// Colour on one wall. With dual-tone off every wall shares the trial colour.
export const getWallColour = (trial: PaintTrial, wallId: string) =>
  getColour(
    trial.isDualTone
      ? (trial.wallColourIds[wallId] ?? trial.colourId)
      : trial.colourId,
  );

export const getFinishSheen = (trial: PaintTrial) =>
  FINISHES.find((finish) => finish.name === trial.finish)?.sheen ?? 0;

// Brightness above zero lightens the paint with white, below zero darkens it with black.
export const getBrightnessOverlay = (brightness: number) => ({
  fill: brightness >= 0 ? "#FFFFFF" : "#000000",
  opacity: Math.abs(brightness) / 100,
});

export const formatBrightness = (brightness: number) =>
  `${brightness > 0 ? "+" : ""}${brightness}`;

export const filterColours = (query: ColourQuery) => {
  const search = query.search.trim().toLowerCase();
  const source =
    query.list === "favourites"
      ? PAINT_COLOURS.filter((colour) => query.favouriteIds.includes(colour.id))
      : query.list === "recent"
        ? query.recentIds.map(getColour)
        : PAINT_COLOURS;
  return source.filter(
    (colour) =>
      (query.brand === BRAND_ALL || colour.brand === query.brand) &&
      (search === "" ||
        colour.name.toLowerCase().includes(search) ||
        colour.code.toLowerCase().includes(search)),
  );
};

export const getAppliedColours = (
  trial: PaintTrial,
  walls: Wall[],
): AppliedColour[] => {
  const applied: AppliedColour[] = [];
  walls.forEach((wall) => {
    const colour = getWallColour(trial, wall.id);
    const existing = applied.find((item) => item.colour.id === colour.id);
    if (existing) existing.wallNames.push(wall.name);
    else applied.push({ colour, wallNames: [wall.name] });
  });
  return applied;
};

export const getTrialDots = (trial: PaintTrial, walls: Wall[]) =>
  getAppliedColours(trial, walls).map((item) => item.colour.hex);

export const getPaintStatusText = (
  hasChanges: boolean,
  status: PaintStatus,
) => {
  if (status === "saving") return "Saving…";
  if (status === "saved") return "All changes saved";
  return hasChanges ? "Unsaved changes" : "No changes yet";
};
