import type { Pattern } from "@shared";

import {
  ALL_KINDS,
  ALL_STATUSES,
  PATTERN_KIND_LABELS,
  PATTERN_STYLE_ALL,
} from "@/constants";
import type { AdminPatternFilters } from "@/types";

export const filterAdminPatterns = (
  patterns: Pattern[],
  filters: AdminPatternFilters,
) => {
  const query = filters.query.trim().toLowerCase();

  return patterns.filter(
    (pattern) =>
      `${pattern.name} ${pattern.description}`.toLowerCase().includes(query) &&
      (filters.kind === ALL_KINDS ||
        PATTERN_KIND_LABELS[pattern.kind] === filters.kind) &&
      (filters.style === PATTERN_STYLE_ALL ||
        pattern.style === filters.style) &&
      (filters.status === ALL_STATUSES || pattern.status === filters.status),
  );
};
