import { X } from "lucide-react";

import { Tag } from "@/components/ui";
import type { ActiveFilter } from "@/types";

export interface ActiveFiltersProps {
  filters: ActiveFilter[];
  onRemove: (filter: ActiveFilter) => void;
  onClearAll: () => void;
}

export const ActiveFilters = ({
  filters,
  onRemove,
  onClearAll,
}: ActiveFiltersProps) => (
  <div className="flex flex-wrap items-center gap-2">
    {filters.map((filter) => (
      <Tag
        key={`${filter.group}-${filter.value}`}
        family={filter.tag}
        className="h-8 pr-1"
      >
        {filter.value}
        <button
          type="button"
          aria-label={`Remove ${filter.value} filter`}
          onClick={() => onRemove(filter)}
          className="flex size-6 cursor-pointer items-center justify-center rounded-full hover:bg-black/10 focus-visible:shadow-ring focus-visible:outline-none"
        >
          <X className="size-3.5 stroke-3" />
        </button>
      </Tag>
    ))}
    <button
      type="button"
      onClick={onClearAll}
      className="cursor-pointer px-1 text-body-sm font-bold text-brand-700 underline underline-offset-[3px] focus-visible:outline-none"
    >
      Clear all
    </button>
  </div>
);
