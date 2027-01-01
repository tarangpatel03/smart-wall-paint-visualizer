import type { PatternKind } from "@shared";

import { ALL_STATUSES } from "./adminColour.constant";
import { PATTERN_STYLE_ALL } from "./paint.constant";
import type { AdminPatternFilters, AdminPatternKindFilter } from "@/types";

export const ALL_KINDS: AdminPatternKindFilter = "All types";

export const PATTERN_KIND_LABELS: Record<PatternKind, AdminPatternKindFilter> =
  {
    motif: "Motif",
    wallpaper: "Wallpaper",
  };

export const ADMIN_PATTERN_KIND_FILTERS: AdminPatternKindFilter[] = [
  ALL_KINDS,
  "Motif",
  "Wallpaper",
];

export const EMPTY_ADMIN_PATTERN_FILTERS: AdminPatternFilters = {
  query: "",
  kind: ALL_KINDS,
  style: PATTERN_STYLE_ALL,
  status: ALL_STATUSES,
};

// Table columns from large screens up.
export const ADMIN_PATTERN_GRID_CLASS =
  "lg:grid lg:grid-cols-[minmax(220px,3fr)_110px_110px_90px] lg:items-center lg:gap-4";
