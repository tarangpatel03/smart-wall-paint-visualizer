import { useState } from "react";
import { Check, ChevronDown, Search, SlidersHorizontal } from "lucide-react";

import { DropdownPanel } from "@/components/ui";
import { LIBRARY_SORT_OPTIONS } from "@/constants";
import type { LibrarySort } from "@/types";

export interface LibraryToolbarProps {
  search: string;
  sort: LibrarySort;
  filterCount: number;
  disabled: boolean;
  onSearchChange: (search: string) => void;
  onSortChange: (sort: LibrarySort) => void;
  onOpenFilters: () => void;
}

const CONTROL_CLASSES =
  "flex h-12 items-center rounded-xl bg-surface shadow-[inset_0_0_0_1.5px_var(--color-field)] focus-within:shadow-[inset_0_0_0_2px_var(--color-brand-600),0_0_0_3px_rgb(95_120_203/0.35)]";

export const LibraryToolbar = ({
  search,
  sort,
  filterCount,
  disabled,
  onSearchChange,
  onSortChange,
  onOpenFilters,
}: LibraryToolbarProps) => {
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortLabel = LIBRARY_SORT_OPTIONS.find(
    (option) => option.value === sort,
  )?.label;

  return (
    <div
      className={`flex flex-wrap items-center gap-3 ${disabled ? "pointer-events-none opacity-60" : ""}`}
    >
      <label
        className={`${CONTROL_CLASSES} min-w-0 flex-1 gap-2.5 px-3.5 max-sm:basis-full sm:max-w-[420px]`}
      >
        <Search className="size-5 flex-none text-ink-muted" />
        <input
          type="search"
          value={search}
          placeholder="Search name, code or HEX"
          aria-label="Search colours"
          onChange={(event) => onSearchChange(event.target.value)}
          className="h-full min-w-0 flex-1 bg-transparent text-body font-medium outline-none placeholder:font-normal placeholder:text-ink-muted"
        />
      </label>
      <div className="relative flex-none">
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={isSortOpen}
          onClick={() => setIsSortOpen((current) => !current)}
          className={`${CONTROL_CLASSES} w-[210px] cursor-pointer gap-1 px-3.5 focus-visible:shadow-ring focus-visible:outline-none`}
        >
          <span className="text-body-sm font-bold">Sort</span>
          <span className="truncate text-[15px] font-normal">{sortLabel}</span>
          <ChevronDown className="ml-auto size-4 flex-none text-ink-muted" />
        </button>
        {isSortOpen && (
          <DropdownPanel
            onClose={() => setIsSortOpen(false)}
            widthClassName="w-[210px]"
          >
            {LIBRARY_SORT_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                role="menuitemradio"
                aria-checked={option.value === sort}
                onClick={() => {
                  onSortChange(option.value);
                  setIsSortOpen(false);
                }}
                className={`flex h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-[15px] hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none ${
                  option.value === sort
                    ? "bg-brand-50 font-bold text-brand-800"
                    : "font-medium"
                }`}
              >
                {option.label}
                {option.value === sort && (
                  <Check className="ml-auto size-4 stroke-3" />
                )}
              </button>
            ))}
          </DropdownPanel>
        )}
      </div>
      <button
        type="button"
        onClick={onOpenFilters}
        className={`${CONTROL_CLASSES} cursor-pointer gap-2 px-4 text-[15px] font-bold hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none lg:hidden`}
      >
        <SlidersHorizontal className="size-5" />
        Filters
        {filterCount > 0 && (
          <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-brand-600 px-2 text-body-sm text-white">
            {filterCount}
          </span>
        )}
      </button>
    </div>
  );
};
