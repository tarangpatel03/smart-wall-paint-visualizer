import { useState } from "react";
import { Check, ChevronDown, X } from "lucide-react";

import { Button, DropdownPanel } from "@/components/ui";
import { LIBRARY_FINISHES } from "@/constants";
import { useOptionLists } from "@/hooks";
import type { ColourBrand, ColourCategory, ColourFamily } from "@shared";

import type { FinishName, LibraryFilters } from "@/types";
import { FilterGroup } from "./FilterGroup";

export interface FilterPanelProps {
  filters: LibraryFilters;
  filterCount: number;
  // The sheet variant sits in a dimmed layer on small screens. The sidebar is always visible on desktop.
  variant: "sidebar" | "sheet";
  onBrandChange: (brand: ColourBrand | null) => void;
  onToggleCategory: (category: ColourCategory) => void;
  onToggleFinish: (finish: FinishName) => void;
  onToggleFamily: (family: ColourFamily) => void;
  onClear: () => void;
  onClose?: () => void;
}

const CHIP_CLASSES =
  "inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-3.5 text-body-sm font-bold focus-visible:shadow-ring focus-visible:outline-none";

const chipTone = (isOn: boolean) =>
  isOn
    ? "bg-brand-600 text-white"
    : "bg-surface text-ink shadow-[inset_0_0_0_1.5px_var(--color-field)] hover:bg-linen";

export const FilterPanel = ({
  filters,
  filterCount,
  variant,
  onBrandChange,
  onToggleCategory,
  onToggleFinish,
  onToggleFamily,
  onClear,
  onClose,
}: FilterPanelProps) => {
  const [isBrandOpen, setIsBrandOpen] = useState(false);
  const { brands, families, categories } = useOptionLists();

  const content = (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-display text-h5 font-normal">
          Filters
          {filterCount > 0 && (
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-linen px-2 text-body-sm font-bold text-ink-soft">
              {filterCount}
            </span>
          )}
        </h2>
        <div className="flex items-center gap-3">
          {filterCount > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="cursor-pointer text-body-sm font-bold text-brand-700 underline underline-offset-[3px] focus-visible:outline-none"
            >
              Clear all
            </button>
          )}
          {onClose && (
            <button
              type="button"
              aria-label="Close filters"
              onClick={onClose}
              className="flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none"
            >
              <X className="size-5" />
            </button>
          )}
        </div>
      </div>

      <FilterGroup
        title="Brand"
        activeCount={filters.brand ? 1 : 0}
        isInitiallyOpen
      >
        <div className="relative">
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={isBrandOpen}
            onClick={() => setIsBrandOpen((current) => !current)}
            className="flex h-11 w-full cursor-pointer items-center gap-1 rounded-xl bg-surface px-3.5 text-[15px] shadow-[inset_0_0_0_1.5px_var(--color-field)] focus-visible:shadow-ring focus-visible:outline-none"
          >
            {filters.brand ?? "All brands"}
            <ChevronDown className="ml-auto size-4 text-ink-muted" />
          </button>
          {isBrandOpen && (
            <DropdownPanel
              onClose={() => setIsBrandOpen(false)}
              widthClassName="w-full"
            >
              {[null, ...brands].map((brand) => (
                <button
                  key={brand ?? "all"}
                  type="button"
                  role="menuitemradio"
                  aria-checked={brand === filters.brand}
                  onClick={() => {
                    onBrandChange(brand);
                    setIsBrandOpen(false);
                  }}
                  className={`flex h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-[15px] hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none ${
                    brand === filters.brand
                      ? "bg-brand-50 font-bold text-brand-800"
                      : "font-medium"
                  }`}
                >
                  {brand ?? "All brands"}
                  {brand === filters.brand && (
                    <Check className="ml-auto size-4 stroke-3" />
                  )}
                </button>
              ))}
            </DropdownPanel>
          )}
        </div>
      </FilterGroup>

      {categories.length > 0 && (
        <FilterGroup title="Category" activeCount={filters.categories.length}>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filters.categories.includes(category)}
                onClick={() => onToggleCategory(category)}
                className={`${CHIP_CLASSES} ${chipTone(filters.categories.includes(category))}`}
              >
                {category}
              </button>
            ))}
          </div>
        </FilterGroup>
      )}

      <FilterGroup title="Finish" activeCount={filters.finishes.length}>
        <div className="flex flex-wrap gap-2">
          {LIBRARY_FINISHES.map((finish) => (
            <button
              key={finish}
              type="button"
              aria-pressed={filters.finishes.includes(finish)}
              onClick={() => onToggleFinish(finish)}
              className={`${CHIP_CLASSES} ${chipTone(filters.finishes.includes(finish))}`}
            >
              {finish}
            </button>
          ))}
        </div>
      </FilterGroup>

      {families.length > 0 && (
        <FilterGroup
          title="Colour family"
          activeCount={filters.families.length}
        >
          <div className="flex flex-wrap gap-2">
            {families.map(({ name: family, dotHex }) => (
              <button
                key={family}
                type="button"
                aria-pressed={filters.families.includes(family)}
                onClick={() => onToggleFamily(family)}
                className={`${CHIP_CLASSES} ${chipTone(filters.families.includes(family))}`}
              >
                <span
                  aria-hidden
                  className="size-3.5 rounded-full shadow-[0_0_0_1.5px_rgb(0_0_0/0.15)]"
                  style={{ backgroundColor: dotHex }}
                />
                {family}
              </button>
            ))}
          </div>
        </FilterGroup>
      )}
    </div>
  );

  if (variant === "sidebar") {
    return (
      <aside className="hidden rounded-2xl bg-surface p-4 shadow-[inset_0_0_0_1.5px_var(--color-line)] lg:block">
        {content}
      </aside>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end lg:hidden">
      <button
        type="button"
        aria-label="Close filters"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-ink/45 enter-fade"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Filters"
        className="relative flex max-h-[85vh] w-full flex-col gap-4 overflow-y-auto rounded-t-3xl bg-surface p-5 shadow-sheet enter-sheet"
      >
        {content}
        <Button size="lg" onClick={onClose}>
          Show colours
        </Button>
      </div>
    </div>
  );
};
