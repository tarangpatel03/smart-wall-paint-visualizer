import { Heart } from "lucide-react";
import type { Pattern } from "@shared";

import { SpinnerIcon } from "@/components/ui/icons";

export interface LibraryPatternCardProps {
  pattern: Pattern;
  isFavourite: boolean;
  isSaving: boolean;
  onToggleFavourite: (id: string) => void;
}

export const LibraryPatternCard = ({
  pattern,
  isFavourite,
  isSaving,
  onToggleFavourite,
}: LibraryPatternCardProps) => (
  <div className="relative overflow-hidden rounded-2xl bg-surface shadow-sm lift">
    <img
      src={pattern.imageUrl}
      alt=""
      className="block h-[120px] w-full bg-linen object-cover"
    />
    <div className="flex flex-col gap-0.5 px-3.5 pt-3 pb-3.5">
      <b className="truncate font-display text-body font-normal">
        {pattern.name}
      </b>
      <span className="text-caption text-ink-soft">
        {pattern.style} · {pattern.kind === "motif" ? "Motif" : "Wallpaper"}
      </span>
      <span className="text-caption text-ink-muted">{pattern.description}</span>
    </div>
    <button
      type="button"
      aria-pressed={isFavourite}
      aria-label={
        isFavourite
          ? `Remove ${pattern.name} from favourites`
          : `Add ${pattern.name} to favourites`
      }
      disabled={isSaving}
      aria-busy={isSaving}
      onClick={() => onToggleFavourite(pattern.id)}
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
