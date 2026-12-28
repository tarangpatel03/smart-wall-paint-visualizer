import { AdminSearchField, AdminSelect } from "@/components/ui";
import { ADMIN_DESIGN_SORTS } from "@/constants";
import type { AdminDesignFilters } from "@/types";

export interface DesignsToolbarProps {
  filters: AdminDesignFilters;
  ownerOptions: string[];
  onChange: (changes: Partial<AdminDesignFilters>) => void;
}

export const DesignsToolbar = ({
  filters,
  ownerOptions,
  onChange,
}: DesignsToolbarProps) => (
  <div className="flex flex-wrap items-center gap-3">
    <AdminSearchField
      label="Search designs"
      placeholder="Search design or owner"
      value={filters.query}
      onChange={(query) => onChange({ query })}
    />
    <AdminSelect
      label="Owner"
      value={filters.owner}
      options={ownerOptions}
      onChange={(owner) => onChange({ owner })}
    />
    <AdminSelect
      label="Sort"
      value={filters.sort}
      options={ADMIN_DESIGN_SORTS}
      onChange={(sort) => onChange({ sort })}
    />
  </div>
);
