import type { FinishName } from "./landing.type";

export type CompareMode = "before" | "compare" | "after";

export type PaintSheetTab = "colours" | "controls" | "walls";

export type PaintStatus = "idle" | "saving" | "saved" | "downloaded";

export type ColourListFilter = "all" | "favourites" | "recent";

// What the paint engine needs to paint one wall.
export interface PaintSettings {
  hex: string;
  // 0 to 100.
  opacity: number;
  // -20 to 20.
  brightness: number;
  // Highlight strength from the finish, 0 to 1.
  sheen: number;
}

export interface PaintTrial {
  id: string;
  name: string;
  // One colour for every wall, used when dual-tone is off. Empty until colours load.
  colourId: string;
  // Colour per wall, used when dual-tone is on.
  wallColourIds: Record<string, string>;
  isDualTone: boolean;
  selectedWallId: string;
  opacity: number;
  brightness: number;
  finish: FinishName;
}
