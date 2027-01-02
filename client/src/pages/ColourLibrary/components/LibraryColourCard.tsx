import { Heart } from "lucide-react";

import type { Colour } from "@shared";

import { ColourBlock } from "@/components/ui";
import { SpinnerIcon } from "@/components/ui/icons";

export interface LibraryColourCardProps {
  colour: Colour;
  isFavourite: boolean;
  isSaving: boolean;
  onOpen: (id: string) => void;
  onToggleFavourite: (id: string) => void;
}

export const LibraryColourCard = ({
  colour,
  isFavourite,
  isSaving,
  onOpen,
  onToggleFavourite,
}: LibraryColourCardProps) => (
  <div className="relative overflow-hidden rounded-2xl bg-surface shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
    <button
      type="button"
      aria-label={`${colour.name}, ${colour.code}. Open details`}
      onClick={() => onOpen(colour.id)}
      className="flex w-full cursor-pointer flex-col text-left focus-visible:shadow-ring focus-visible:outline-none"
    >
      <ColourBlock hex={colour.hex} className="h-[120px] w-full rounded-none" />
      <span className="flex flex-col gap-0.5 px-3.5 pt-3 pb-3.5">
        <b className="truncate font-display text-body font-normal">
          {colour.name}
        </b>
        <span className="font-mono text-caption text-ink-soft">
          {colour.hex} · {colour.code}
        </span>
        <span className="text-caption text-ink-muted">{colour.brand}</span>
        <span className="mt-1.5 flex flex-wrap gap-1">
          {[
            ...colour.finishes.slice(0, 2),
            ...(colour.finishes.length > 2
              ? [`+${colour.finishes.length - 2}`]
              : []),
          ].map((finish) => (
            <span
              key={finish}
              className="rounded-md bg-linen px-1.5 py-0.5 text-caption font-semibold text-ink-soft"
            >
              {finish}
            </span>
          ))}
        </span>
      </span>
    </button>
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
      className="absolute top-1 right-1 flex size-11 cursor-pointer items-center justify-center focus-visible:outline-none"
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
