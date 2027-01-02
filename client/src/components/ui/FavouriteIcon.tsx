import { useState } from "react";
import { Heart } from "lucide-react";

import { SpinnerIcon } from "./icons";

export interface FavouriteIconProps {
  isFavourite: boolean;
  isSaving: boolean;
  // Icon size, e.g. 'size-4'.
  className?: string;
}

// Heart for a favourite button, with a spinner while saving.
export const FavouriteIcon = ({
  isFavourite,
  isSaving,
  className = "",
}: FavouriteIconProps) => {
  // Pops only after a save made here, not for hearts already filled on load.
  const [hasSaved, setHasSaved] = useState(false);
  if (isSaving && !hasSaved) setHasSaved(true);

  if (isSaving) return <SpinnerIcon className={className} />;

  const isPopping = hasSaved && isFavourite;

  return (
    <span className="relative inline-flex">
      <Heart
        className={`${className} ${isFavourite ? "fill-current" : ""} ${isPopping ? "motion-safe:animate-heart-pop" : ""}`}
      />
      {isPopping && (
        <span
          aria-hidden
          className="pointer-events-none absolute -inset-1 rounded-full border-2 border-current opacity-0 motion-safe:animate-burst"
        />
      )}
    </span>
  );
};
