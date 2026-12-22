import { Button } from "@/components/ui";
import { LibraryColourCard } from "./LibraryColourCard";
import type { LibraryColour } from "@/types";

export const COLOUR_GRID_CLASSES =
  "grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4";

export interface ColourGridProps {
  colours: LibraryColour[];
  favouriteIds: number[];
  remainingCount: number;
  isLoadingMore: boolean;
  onOpen: (id: number) => void;
  onToggleFavourite: (id: number) => void;
  onLoadMore: () => void;
}

export const ColourGrid = ({
  colours,
  favouriteIds,
  remainingCount,
  isLoadingMore,
  onOpen,
  onToggleFavourite,
  onLoadMore,
}: ColourGridProps) => (
  <div className="flex flex-col gap-6">
    <div className={COLOUR_GRID_CLASSES}>
      {colours.map((colour) => (
        <LibraryColourCard
          key={colour.id}
          colour={colour}
          isFavourite={favouriteIds.includes(colour.id)}
          onOpen={onOpen}
          onToggleFavourite={onToggleFavourite}
        />
      ))}
    </div>
    {remainingCount > 0 && (
      <div className="flex flex-col items-center gap-2">
        <Button
          variant="outline"
          size="lg"
          disabled={isLoadingMore}
          onClick={onLoadMore}
        >
          {isLoadingMore ? "Loading more…" : "Load more colours"}
        </Button>
        <span className="text-body-sm text-ink-soft">
          {remainingCount} more to show
        </span>
      </div>
    )}
  </div>
);
