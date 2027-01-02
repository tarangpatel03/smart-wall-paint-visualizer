import { ExternalLink, X } from "lucide-react";
import type { AdminDesign, Colour } from "@shared";

import {
  Button,
  ButtonLink,
  ColourBlock,
  FallbackImage,
  Modal,
} from "@/components/ui";
import {
  getCardTint,
  getDesignColours,
  getInitials,
  getSavedLabel,
  TAG_FAMILY_CLASSES,
} from "@/utils";

export interface DesignViewModalProps {
  design: AdminDesign;
  colours: Colour[];
  onClose: () => void;
}

const sectionLabelClassName =
  "text-caption font-bold tracking-[0.06em] text-ink-muted uppercase";

export const DesignViewModal = ({
  design,
  colours,
  onClose,
}: DesignViewModalProps) => {
  const { owner } = design;
  const tint = TAG_FAMILY_CLASSES[getCardTint(owner.id)];
  const usedColours = getDesignColours(design, colours);

  return (
    <Modal
      titleId="design-view-title"
      onClose={onClose}
      widthClassName="max-w-[720px]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2
            id="design-view-title"
            className="font-display text-[28px] leading-[34px]"
          >
            {design.name}
          </h2>
          <span className="text-body-sm text-ink-soft">
            {getSavedLabel(design.savedAt)}
          </span>
        </div>
        <Button variant="ghost" iconOnly aria-label="Close" onClick={onClose}>
          <X />
        </Button>
      </div>

      <div className="h-[300px] overflow-hidden rounded-2xl bg-linen ring-1 ring-line">
        <FallbackImage
          src={design.previewUrl}
          alt={`${design.name}, painted`}
          className="size-full object-contain"
        />
      </div>
      <p className="text-body-sm text-ink-soft">
        Colours on screen are a guide only. Test a sample in your room first.
      </p>

      <div className="flex flex-wrap items-start gap-x-8 gap-y-4">
        <div className="flex flex-col gap-1.5">
          <span className={sectionLabelClassName}>Owner</span>
          <div className="flex items-center gap-2.5">
            <span
              className={`flex size-10 flex-none items-center justify-center rounded-xl font-display text-body ${tint.tile} ${tint.edgeWide}`}
            >
              {getInitials(owner.name)}
            </span>
            <div className="flex flex-col">
              <b className="font-bold">{owner.name}</b>
              <span className="text-caption text-ink-muted">{owner.email}</span>
            </div>
          </div>
        </div>
        {usedColours.length > 0 && (
          <div className="flex flex-col gap-1.5">
            <span className={sectionLabelClassName}>Colours used</span>
            <div className="flex flex-wrap gap-3">
              {usedColours.map((colour) => (
                <div key={colour.id} className="flex items-center gap-2">
                  <ColourBlock
                    hex={colour.hex}
                    label={colour.name}
                    className="size-7 rounded-full"
                  />
                  <div className="flex flex-col">
                    <b className="text-body-sm font-bold">{colour.name}</b>
                    <span className="font-mono text-caption text-ink-muted">
                      {colour.code}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap justify-end gap-2.5">
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
        <ButtonLink to={design.previewUrl} target="_blank" rel="noreferrer">
          <ExternalLink /> Open picture
        </ButtonLink>
      </div>
    </Modal>
  );
};
