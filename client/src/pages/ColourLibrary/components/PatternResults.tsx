import { CloudOff, Search } from "lucide-react";
import type { Pattern } from "@shared";

import {
  Button,
  EmptyState,
  SkeletonCard,
  SkeletonGroup,
} from "@/components/ui";
import { COLOUR_GRID_CLASSES } from "./ColourGrid";
import { LibraryPatternCard } from "./LibraryPatternCard";

export interface PatternResultsProps {
  patterns: Pattern[];
  isLoading: boolean;
  isError: boolean;
  favouriteIds: string[];
  savingIds: string[];
  onToggleFavourite: (id: string) => void;
  onRetry: () => void;
  onClear: () => void;
}

export const PatternResults = ({
  patterns,
  isLoading,
  isError,
  favouriteIds,
  savingIds,
  onToggleFavourite,
  onRetry,
  onClear,
}: PatternResultsProps) => {
  if (isLoading)
    return (
      <SkeletonGroup
        label="Loading patterns"
        count={8}
        className={COLOUR_GRID_CLASSES}
      >
        <SkeletonCard
          imageClassName="h-[120px]"
          lines={["w-[65%]", "w-[85%]", "w-[45%]"]}
        />
      </SkeletonGroup>
    );
  if (isError)
    return (
      <EmptyState
        icon={CloudOff}
        family="rose"
        title="Couldn't load patterns"
        description="Check your connection and try again."
      >
        <Button variant="outline" onClick={onRetry}>
          Try again
        </Button>
      </EmptyState>
    );
  if (patterns.length === 0)
    return (
      <EmptyState
        icon={Search}
        family="sky"
        title="No patterns found"
        description="Try a different name or style, or clear the search to see every pattern."
      >
        <Button variant="outline" onClick={onClear}>
          Clear search
        </Button>
      </EmptyState>
    );
  return (
    <div className={COLOUR_GRID_CLASSES}>
      {patterns.map((pattern) => (
        <LibraryPatternCard
          key={pattern.id}
          pattern={pattern}
          isFavourite={favouriteIds.includes(pattern.id)}
          isSaving={savingIds.includes(pattern.id)}
          onToggleFavourite={onToggleFavourite}
        />
      ))}
    </div>
  );
};
