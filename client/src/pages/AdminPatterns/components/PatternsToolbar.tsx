import { AdminSearchField, AdminSelect } from "@/components/ui";
import {
  ADMIN_COLOUR_STATUS_FILTERS,
  ADMIN_PATTERN_KIND_FILTERS,
  PATTERN_STYLE_OPTIONS,
} from "@/constants";
import type { AdminPatternFilters } from "@/types";

export interface PatternsToolbarProps {
  filters: AdminPatternFilters;
  onChange: (changes: Partial<AdminPatternFilters>) => void;
}

export const PatternsToolbar = ({
  filters,
  onChange,
}: PatternsToolbarProps) => (
  <div className="flex flex-wrap items-center gap-3">
    <AdminSearchField
      label="Search patterns"
      placeholder="Search name or description"
      value={filters.query}
      onChange={(query) => onChange({ query })}
    />
    <AdminSelect
      label="Type"
      value={filters.kind}
      options={ADMIN_PATTERN_KIND_FILTERS}
      onChange={(kind) => onChange({ kind })}
    />
    <AdminSelect
      label="Style"
      value={filters.style}
      options={PATTERN_STYLE_OPTIONS}
      onChange={(style) => onChange({ style })}
    />
    <AdminSelect
      label="Status"
      value={filters.status}
      options={ADMIN_COLOUR_STATUS_FILTERS}
      onChange={(status) => onChange({ status })}
    />
  </div>
);
