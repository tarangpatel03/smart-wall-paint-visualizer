import type { PatternStyle, SavePatternRequest } from "@shared";

import type { AdminColourStatusFilter } from "./adminColour.type";

export type AdminPatternKindFilter = "All types" | "Motif" | "Wallpaper";

export interface AdminPatternFilters {
  query: string;
  kind: AdminPatternKindFilter;
  style: "All styles" | PatternStyle;
  // Patterns share the colour statuses.
  status: AdminColourStatusFilter;
}

export interface AdminPatternForm extends SavePatternRequest {
  // A newly picked image, uploaded on save.
  file: File | null;
  // The picked file or the stored image; empty until there is one.
  previewUrl: string;
}

export interface AdminPatternErrors {
  name?: string;
  description?: string;
  image?: string;
  style?: string;
}

// Which dialog is open. The form dialog edits the pattern with editId, or adds one when editId is null.
export type AdminPatternDialog =
  | { type: "form"; editId: string | null }
  | { type: "delete"; editId: string }
  | null;
