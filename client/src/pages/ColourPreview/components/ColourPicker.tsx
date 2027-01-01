import { useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import type { Colour } from "@shared";

import { Alert, Button, DropdownPanel, Skeleton } from "@/components/ui";
import { BRAND_ALL, COLOUR_LIST_FILTERS } from "@/constants";
import { useOptionLists } from "@/hooks";
import { ColourSwatchCard } from "./ColourSwatchCard";
import type { ColourListFilter } from "@/types";

export interface ColourPickerProps {
  colours: Colour[];
  isLoading: boolean;
  isError: boolean;
  selectedId: string;
  search: string;
  brand: string;
  list: ColourListFilter;
  favouriteIds: string[];
  savingFavouriteIds: string[];
  hasFilters: boolean;
  onSearchChange: (search: string) => void;
  onBrandChange: (brand: string) => void;
  onListChange: (list: ColourListFilter) => void;
  onSelect: (id: string) => void;
  onToggleFavourite: (id: string) => void;
  onClearFilters: () => void;
  onRetry: () => void;
}

const CONTROL_CLASSES =
  "flex h-11 items-center rounded-xl bg-surface shadow-[inset_0_0_0_1.5px_var(--color-field)] focus-within:shadow-[inset_0_0_0_2px_var(--color-brand-600),0_0_0_3px_rgb(95_120_203/0.35)]";

export const ColourPicker = ({
  colours,
  isLoading,
  isError,
  selectedId,
  search,
  brand,
  list,
  favouriteIds,
  savingFavouriteIds,
  hasFilters,
  onSearchChange,
  onBrandChange,
  onListChange,
  onSelect,
  onToggleFavourite,
  onClearFilters,
  onRetry,
}: ColourPickerProps) => {
  const [isBrandOpen, setIsBrandOpen] = useState(false);
  const { brands } = useOptionLists();

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        <label className={`${CONTROL_CLASSES} min-w-0 flex-1 gap-2 px-3`}>
          <Search className="size-5 flex-none text-ink-muted" />
          <input
            type="search"
            value={search}
            placeholder="Search name or code"
            aria-label="Search colours"
            onChange={(event) => onSearchChange(event.target.value)}
            className="h-full min-w-0 flex-1 bg-transparent text-body-sm font-medium outline-none placeholder:font-normal placeholder:text-ink-muted"
          />
        </label>
        <div className="relative flex-none">
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={isBrandOpen}
            onClick={() => setIsBrandOpen((current) => !current)}
            className={`${CONTROL_CLASSES} w-[150px] cursor-pointer gap-1 px-3 focus-visible:shadow-ring focus-visible:outline-none`}
          >
            <span className="truncate text-body-sm font-medium">{brand}</span>
            <ChevronDown className="ml-auto size-4 flex-none text-ink-muted" />
          </button>
          {isBrandOpen && (
            <DropdownPanel
              onClose={() => setIsBrandOpen(false)}
              widthClassName="w-[200px]"
            >
              {[BRAND_ALL, ...brands].map((name) => (
                <button
                  key={name}
                  type="button"
                  role="menuitemradio"
                  aria-checked={name === brand}
                  onClick={() => {
                    onBrandChange(name);
                    setIsBrandOpen(false);
                  }}
                  className={`flex h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-[15px] hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none ${
                    name === brand
                      ? "bg-brand-50 font-bold text-brand-800"
                      : "font-medium"
                  }`}
                >
                  {name}
                  {name === brand && (
                    <Check className="ml-auto size-4 stroke-3" />
                  )}
                </button>
              ))}
            </DropdownPanel>
          )}
        </div>
      </div>

      <div
        role="group"
        aria-label="Colour list"
        className="flex flex-wrap gap-2"
      >
        {COLOUR_LIST_FILTERS.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === list}
            onClick={() => onListChange(option.value)}
            className={`h-9 cursor-pointer rounded-full px-3.5 text-body-sm font-bold focus-visible:shadow-ring focus-visible:outline-none ${
              option.value === list
                ? "bg-brand-600 text-white"
                : "bg-linen text-ink-soft hover:text-ink"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <span aria-live="polite" className="text-body-sm text-ink-soft">
          {isLoading || isError
            ? " "
            : `${colours.length} ${colours.length === 1 ? "colour" : "colours"}`}
        </span>
        {hasFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="cursor-pointer text-body-sm font-bold text-brand-700 underline underline-offset-[3px] focus-visible:outline-none"
          >
            Clear filters
          </button>
        )}
      </div>

      {isError ? (
        <Alert variant="error" title="We couldn’t load the colours">
          <p className="text-body-sm text-ink-soft">
            Your preview is safe. Check your connection and try again.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-2"
            onClick={onRetry}
          >
            Try again
          </Button>
        </Alert>
      ) : isLoading ? (
        <div
          role="status"
          aria-label="Loading colours"
          className="grid grid-cols-2 gap-3 p-0.5"
        >
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="h-[122px]" rounded="lg" />
          ))}
        </div>
      ) : colours.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-xl bg-linen px-4 py-8 text-center">
          <b className="font-display text-h5 font-normal">No colours found</b>
          <p className="text-body-sm text-ink-soft">
            Try a different name or code, or clear the filters.
          </p>
          <Button variant="outline" size="sm" onClick={onClearFilters}>
            Clear filters
          </Button>
        </div>
      ) : (
        <div className="grid max-h-[340px] grid-cols-2 gap-3 overflow-y-auto p-0.5">
          {colours.map((colour) => (
            <ColourSwatchCard
              key={colour.id}
              colour={colour}
              isSelected={colour.id === selectedId}
              isFavourite={favouriteIds.includes(colour.id)}
              isSaving={savingFavouriteIds.includes(colour.id)}
              onSelect={onSelect}
              onToggleFavourite={onToggleFavourite}
            />
          ))}
        </div>
      )}
    </div>
  );
};
