import type { Colour, Wall } from "@shared";

import { BRAND_ALL, FINISHES } from "@/constants";
import type { ColourListFilter, PaintStatus, PaintTrial } from "@/types";

export interface ColourQuery {
  search: string;
  brand: string;
  list: ColourListFilter;
  favouriteIds: string[];
  recentIds: string[];
}

export interface AppliedColour {
  colour: Colour;
  wallNames: string[];
}

// Colour on one wall. With dual-tone off every wall shares the trial colour.
// Undefined while the colours are still loading.
export const getWallColour = (
  colours: Colour[],
  trial: PaintTrial,
  wallId: string,
) => {
  const id = trial.isDualTone
    ? (trial.wallColourIds[wallId] ?? trial.colourId)
    : trial.colourId;
  return colours.find((colour) => colour.id === id);
};

export const getFinishSheen = (trial: PaintTrial) =>
  FINISHES.find((finish) => finish.name === trial.finish)?.sheen ?? 0;

// Brightness above zero lightens the paint with white, below zero darkens it with black.
export const getBrightnessOverlay = (brightness: number) => ({
  fill: brightness >= 0 ? "#FFFFFF" : "#000000",
  opacity: Math.abs(brightness) / 100,
});

export const formatBrightness = (brightness: number) =>
  `${brightness > 0 ? "+" : ""}${brightness}`;

export const filterColours = (colours: Colour[], query: ColourQuery) => {
  const search = query.search.trim().toLowerCase();
  const source =
    query.list === "favourites"
      ? colours.filter((colour) => query.favouriteIds.includes(colour.id))
      : query.list === "recent"
        ? query.recentIds.flatMap((id) =>
            colours.filter((colour) => colour.id === id),
          )
        : colours;
  return source.filter(
    (colour) =>
      (query.brand === BRAND_ALL || colour.brand === query.brand) &&
      (search === "" ||
        colour.name.toLowerCase().includes(search) ||
        colour.code.toLowerCase().includes(search)),
  );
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
  status: PaintStatus,
) => {
  if (status === "saving") return "Saving…";
  if (status === "saved") return "All changes saved";
  return hasChanges ? "Unsaved changes" : "No changes yet";
};
