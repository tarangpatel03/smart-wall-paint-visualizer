import { Check, Heart } from "lucide-react";

import type { Colour } from "@shared";

import { SpinnerIcon } from "@/components/ui/icons";

export interface ColourSwatchCardProps {
  colour: Colour;
  isSelected: boolean;
  isFavourite: boolean;
  isSaving: boolean;
  onSelect: (id: string) => void;
  onToggleFavourite: (id: string) => void;
}

export const ColourSwatchCard = ({
  colour,
  isSelected,
  isFavourite,
  isSaving,
  onSelect,
  onToggleFavourite,
}: ColourSwatchCardProps) => (
  <div
    className={`relative overflow-hidden rounded-xl bg-surface ${
      isSelected
        ? "shadow-[inset_0_0_0_2.5px_var(--color-brand-600)]"
        : "shadow-[inset_0_0_0_1.5px_var(--color-line)]"
    }`}
  >
    <button
      type="button"
      aria-pressed={isSelected}
      aria-label={`${colour.name}, ${colour.code}`}
      onClick={() => onSelect(colour.id)}
      className="flex w-full cursor-pointer flex-col text-left focus-visible:shadow-ring focus-visible:outline-none"
    >
      <span
        className="block h-16 w-full"
        style={{ backgroundColor: colour.hex }}
      />
      <span className="flex flex-col px-2.5 py-2">
        <b className="truncate text-body-sm font-bold">{colour.name}</b>
        <span className="text-caption text-ink-soft">{colour.code}</span>
        <span className="font-mono text-caption text-ink-muted">
          {colour.hex}
        </span>
      </span>
    </button>
    {isSelected && (
      <span className="pointer-events-none absolute top-2 left-2 flex size-6 items-center justify-center rounded-full bg-brand-600 text-white">
        <Check className="size-4 stroke-3" />
      </span>
    )}
    <button
      type="button"
      aria-pressed={isFavourite}
      aria-label={
        isFavourite
          ? `Remove ${colour.name} from favourites`
          : `Add ${colour.name} to favourites`
      }
      disabled={isSaving}
      aria-busy={isSaving}
      onClick={() => onToggleFavourite(colour.id)}
      className="absolute top-0.5 right-0.5 flex size-11 cursor-pointer items-center justify-center focus-visible:outline-none"
    >
      <span className="flex size-9 items-center justify-center rounded-full bg-white/90 text-clay-600 shadow-xs">
        {isSaving ? (
          <SpinnerIcon className="size-4" />
        ) : (
          <Heart className={`size-4 ${isFavourite ? "fill-current" : ""}`} />
        )}
      </span>
    </button>
  </div>
);
