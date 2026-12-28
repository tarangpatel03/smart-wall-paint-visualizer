export type CompareMode = "before" | "compare" | "after";

export type PaintSheetTab = "colours" | "controls" | "walls";

export type PaintStatus =
  "idle" | "saving" | "saved" | "saveFailed" | "downloaded" | "downloadFailed";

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
