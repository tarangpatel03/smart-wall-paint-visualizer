import type { PatternStyle } from "@shared";

import type { AdminColourStatusFilter } from "./adminColour.type";

export type AdminPatternKindFilter = "All types" | "Motif" | "Wallpaper";

export interface AdminPatternFilters {
  query: string;
  kind: AdminPatternKindFilter;
  style: "All styles" | PatternStyle;
  // Patterns share the colour statuses.
  status: AdminColourStatusFilter;
}
