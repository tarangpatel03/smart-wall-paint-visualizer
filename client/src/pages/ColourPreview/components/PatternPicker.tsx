import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";

import { Alert, Button, DropdownPanel, Skeleton } from "@/components/ui";
import { PATTERN_LIST_FILTERS, PATTERN_STYLE_OPTIONS } from "@/constants";
import type { PaintController } from "@/hooks";
import { PatternSwatchCard } from "./PatternSwatchCard";

export interface PatternPickerProps {
  paint: PaintController;
}

export const PatternPicker = ({ paint }: PatternPickerProps) => {
  const [isStyleOpen, setIsStyleOpen] = useState(false);
  const {
    patterns,
    patternStyle,
    patternList,
    isPatternsLoading: isLoading,
    isPatternsError: isError,
  } = paint;
  const selectedId =
    paint.trial.wallPatterns?.[paint.trial.selectedWallId]?.patternId;

  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={isStyleOpen}
          onClick={() => setIsStyleOpen((current) => !current)}
          className="flex h-11 w-full cursor-pointer items-center gap-1 rounded-xl bg-surface px-3 shadow-[inset_0_0_0_1.5px_var(--color-field)] focus-visible:shadow-ring focus-visible:outline-none"
        >
          <span className="truncate text-body-sm font-medium">
            {patternStyle}
          </span>
          <ChevronDown className="ml-auto size-4 flex-none text-ink-muted" />
        </button>
        {isStyleOpen && (
          <DropdownPanel
            onClose={() => setIsStyleOpen(false)}
            widthClassName="w-[200px]"
          >
            {PATTERN_STYLE_OPTIONS.map((name) => (
              <button
                key={name}
                type="button"
                role="menuitemradio"
                aria-checked={name === patternStyle}
                onClick={() => {
                  paint.setPatternStyle(name);
                  setIsStyleOpen(false);
                }}
                className={`flex h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-[15px] hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none ${
                  name === patternStyle
                    ? "bg-brand-50 font-bold text-brand-800"
                    : "font-medium"
                }`}
              >
                {name}
                {name === patternStyle && (
                  <Check className="ml-auto size-4 stroke-3" />
                )}
              </button>
            ))}
          </DropdownPanel>
        )}
      </div>

      <div
        role="group"
        aria-label="Pattern list"
        className="flex flex-wrap gap-2"
      >
        {PATTERN_LIST_FILTERS.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === patternList}
            onClick={() => paint.setPatternList(option.value)}
            className={`h-9 cursor-pointer rounded-full px-3.5 text-body-sm font-bold focus-visible:shadow-ring focus-visible:outline-none ${
              option.value === patternList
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
            ? " "
            : `${patterns.length} ${patterns.length === 1 ? "pattern" : "patterns"}`}
        </span>
        {paint.hasPatternFilters && (
          <button
            type="button"
            onClick={paint.clearPatternFilters}
            className="cursor-pointer text-body-sm font-bold text-brand-700 underline underline-offset-[3px] focus-visible:shadow-ring focus-visible:outline-none"
          >
            Clear filters
          </button>
        )}
      </div>

      {isError ? (
        <Alert variant="error" title="We couldn’t load the patterns">
          <p className="text-body-sm text-ink-soft">
            Your preview is safe. Check your connection and try again.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-2"
            onClick={paint.retryPatterns}
          >
            Try again
          </Button>
        </Alert>
      ) : isLoading ? (
        <div
          role="status"
          aria-label="Loading patterns"
          className="grid grid-cols-2 gap-3 p-0.5"
        >
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="h-[122px]" rounded="lg" />
          ))}
        </div>
      ) : patterns.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-xl bg-linen px-4 py-8 text-center">
          <b className="font-display text-h5 font-normal">No patterns found</b>
          <p className="text-body-sm text-ink-soft">
            Try another style, or clear the filters.
          </p>
        </div>
      ) : (
        <div className="grid max-h-[340px] grid-cols-2 gap-3 overflow-y-auto p-0.5">
          {patterns.map((pattern) => (
            <PatternSwatchCard
              key={pattern.id}
              pattern={pattern}
              isSelected={pattern.id === selectedId}
              isFavourite={paint.favouritePatternIds.includes(pattern.id)}
              isSaving={paint.savingFavouritePatternIds.includes(pattern.id)}
              onSelect={paint.choosePattern}
              onToggleFavourite={paint.toggleFavouritePattern}
            />
          ))}
        </div>
      )}
    </div>
  );
};
