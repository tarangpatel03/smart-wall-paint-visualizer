import { AdminSearchField, AdminSelect } from "@/components/ui";
import { ADMIN_COLOUR_STATUS_FILTERS, ALL_BRANDS } from "@/constants";
import { useOptionLists } from "@/hooks";
import type { AdminColourFilters } from "@/types";

export interface ColoursToolbarProps {
  filters: AdminColourFilters;
  onChange: (changes: Partial<AdminColourFilters>) => void;
}

export const ColoursToolbar = ({ filters, onChange }: ColoursToolbarProps) => {
  const { brands } = useOptionLists();

  return (
    <div className="flex flex-wrap items-center gap-3">
      <AdminSearchField
        label="Search colours"
        placeholder="Search name, HEX or code"
        value={filters.query}
        onChange={(query) => onChange({ query })}
      />
      <AdminSelect
        label="Brand"
        value={filters.brand}
        options={[ALL_BRANDS, ...brands]}
        onChange={(brand) => onChange({ brand })}
      />
      <AdminSelect
        label="Status"
        value={filters.status}
        options={ADMIN_COLOUR_STATUS_FILTERS}
        onChange={(status) => onChange({ status })}
      />
    </div>
  );
};
