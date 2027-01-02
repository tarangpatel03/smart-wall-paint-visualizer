import { generatePath, Link } from "react-router";
import type { Colour, ProjectSummary } from "@shared";

import { Button, ChipCard, ColourBlock, FallbackImage } from "@/components/ui";
import { SpinnerIcon } from "@/components/ui/icons";
import { Ellipsis, Heart } from "lucide-react";
import { DESIGN_MAX_DOTS, ROUTE_PATHS } from "@/constants";
import { DesignCardMenu } from "./DesignCardMenu";
import { getCardTint, getSavedLabel, getThumbnailUrl } from "@/utils";

export interface DesignCardProps {
  design: ProjectSummary;
  // Colours used in the saved trial.
  colours: Colour[];
  isMenuOpen: boolean;
  // The favourite change is being saved.
  isSaving: boolean;
  onToggleFavourite: () => void;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onRename: () => void;
  onDuplicate: () => void;
  onDownload: () => void;
  onDelete: () => void;
}

export const DesignCard = ({
  design,
  colours,
  isMenuOpen,
  isSaving,
  onToggleFavourite,
  onToggleMenu,
  onCloseMenu,
  onRename,
  onDuplicate,
  onDownload,
  onDelete,
}: DesignCardProps) => {
  const path = generatePath(ROUTE_PATHS.colourPreview, {
    projectId: design.id,
  });

  return (
    <div className="relative">
      <ChipCard family={getCardTint(design.id)} hole className="lift">
        <Link
          to={path}
          aria-label={`Open ${design.name}`}
          className="relative ml-2.5 block h-[148px] focus-visible:shadow-ring focus-visible:outline-none"
        >
          <FallbackImage
            src={getThumbnailUrl(design.previewUrl)}
            alt=""
            loading="lazy"
            className="size-full object-cover"
          />
        </Link>
        <button
          type="button"
          aria-pressed={design.isFavourite}
          aria-label={`${design.isFavourite ? "Remove from favourites" : "Add to favourites"}: ${design.name}`}
          disabled={isSaving}
          aria-busy={isSaving}
          onClick={onToggleFavourite}
          className={`absolute top-2.5 right-9 z-[4] flex size-8 cursor-pointer items-center justify-center rounded-full bg-surface shadow-sm focus-visible:shadow-ring focus-visible:outline-none ${
            design.isFavourite
              ? "text-clay-600"
              : "text-ink-soft hover:text-clay-600"
          }`}
        >
          {isSaving ? (
            <SpinnerIcon className="size-[18px]" />
          ) : (
            <Heart
              className={`size-[18px] ${design.isFavourite ? "fill-current" : ""}`}
            />
          )}
        </button>
        <div className="flex flex-col gap-1 py-3.5 pr-4 pb-4 pl-6">
          <Link
            to={path}
            className="font-display text-xl leading-[26px] focus-visible:shadow-ring focus-visible:outline-none"
          >
            {design.name}
          </Link>
          <span className="text-body-sm text-ink-muted">
            {getSavedLabel(design.savedAt)}
          </span>
          <div className="mt-1.5 flex items-center justify-between">
            <div className="flex gap-1.5">
              {colours.slice(0, DESIGN_MAX_DOTS).map((colour, index) => (
                <ColourBlock
                  key={`${colour.id}-${index}`}
                  hex={colour.hex}
                  label={`${colour.name}, ${colour.code}`}
                  title={`${colour.name}, ${colour.code}`}
                  className="size-[22px] rounded-full"
                />
              ))}
            </div>
            <Button
              variant="ghost"
              size="sm"
              iconOnly
              aria-haspopup="menu"
              aria-expanded={isMenuOpen}
              aria-label={`More options for ${design.name}`}
              onClick={onToggleMenu}
            >
              <Ellipsis />
            </Button>
          </div>
        </div>
      </ChipCard>
      {isMenuOpen && (
        <DesignCardMenu
          openPath={path}
          onClose={onCloseMenu}
          onRename={onRename}
          onDuplicate={onDuplicate}
          onDownload={onDownload}
          onDelete={onDelete}
        />
      )}
    </div>
  );
};
