import type { ColourStatus } from "./colour.type.js";

// A motif is printed over the paint; a wallpaper replaces it.
export type PatternKind = "motif" | "wallpaper";

// A name from the admin's list of styles.
export type PatternStyle = string;

export type PatternStatus = ColourStatus;

// A wall pattern as the API sends it.
export interface Pattern {
  id: string;
  name: string;
  description: string;
  kind: PatternKind;
  style: PatternStyle;
  imageUrl: string;
  status: PatternStatus;
}

// What an admin sends to add or change a pattern.
export type SavePatternRequest = Omit<Pattern, "id"> & {
  // Sent with a newly uploaded image only.
  imagePublicId?: string;
};
