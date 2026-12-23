import type { ColourSample, FinishName } from "./landing.type";

export type CompareMode = "before" | "compare" | "after";

export type PaintSheetTab = "colours" | "controls" | "walls";

export type PaintStatus = "idle" | "saving" | "saved" | "downloaded";

export type ColourListFilter = "all" | "favourites" | "recent";

export interface PaintColour extends ColourSample {
  brand: string;
  finishes: FinishName[];
}

export interface PaintTrial {
  id: string;
  name: string;
  // One colour for every wall, used when dual-tone is off.
  colourId: number;
  // Colour per wall, used when dual-tone is on.
  wallColourIds: Record<string, number>;
  isDualTone: boolean;
  selectedWallId: string;
  opacity: number;
  brightness: number;
  finish: FinishName;
}
