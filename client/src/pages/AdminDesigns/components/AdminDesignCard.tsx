import { Eye } from "lucide-react";
import type { AdminDesign, Colour } from "@shared";

import { Button, ChipCard, ColourBlock, FallbackImage } from "@/components/ui";
import { DESIGN_MAX_DOTS } from "@/constants";
import {
  getCardTint,
  getDesignColours,
  getInitials,
  getSavedLabel,
  getThumbnailUrl,
  TAG_FAMILY_CLASSES,
} from "@/utils";

export interface AdminDesignCardProps {
  design: AdminDesign;
  colours: Colour[];
  onView: (id: string) => void;
}

export const AdminDesignCard = ({
  design,
  colours,
  onView,
}: AdminDesignCardProps) => {
  const { owner } = design;
  // By owner, so one person's designs share a colour.
  const tint = getCardTint(owner.id);
  const tintClasses = TAG_FAMILY_CLASSES[tint];

  return (
    <ChipCard family={tint} hole>
      <button
        type="button"
        aria-label={`View ${design.name} by ${owner.name}`}
        onClick={() => onView(design.id)}
        className="relative ml-2.5 block h-[148px] w-[calc(100%-10px)] cursor-pointer focus-visible:shadow-ring focus-visible:outline-none"
      >
        <FallbackImage
          src={getThumbnailUrl(design.previewUrl)}
          alt=""
          loading="lazy"
          className="size-full object-cover"
        />
      </button>
      <div className="flex flex-col gap-2 py-3.5 pr-4 pb-4 pl-6">
        <span className="font-display text-xl leading-[26px]">
          {design.name}
        </span>
        <div className="flex items-center gap-2">
          <span
            className={`flex size-7 flex-none items-center justify-center rounded-[9px] font-display text-[11px] ${tintClasses.tile} ${tintClasses.edge}`}
          >
            {getInitials(owner.name)}
          </span>
          <span className="truncate text-body-sm font-semibold">
            {owner.name}
          </span>
        </div>
        <span className="text-body-sm text-ink-muted">
          {getSavedLabel(design.savedAt)}
        </span>
        <div className="mt-1.5 flex items-center justify-between">
          <div className="flex gap-1.5">
            {getDesignColours(design, colours)
              .slice(0, DESIGN_MAX_DOTS)
              .map((colour) => (
                <ColourBlock
                  key={colour.id}
                  hex={colour.hex}
                  className="size-[22px] rounded-full"
                />
              ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            iconOnly
            aria-label={`View ${design.name}`}
            onClick={() => onView(design.id)}
          >
            <Eye />
          </Button>
        </div>
      </div>
    </ChipCard>
  );
};
