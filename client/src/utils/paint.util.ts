import type { Colour, Wall, PaintTrial, WallSettings } from "@shared";

import { BRAND_ALL, FINISHES, PAINT_QUICK_COLOURS } from "@/constants";
import type { ColourListFilter, FinishName, PaintStatus } from "@/types";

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
