import { useEffect } from "react";
import { Heart, X } from "lucide-react";

import type { Colour } from "@shared";

import { Button, ButtonLink, ColourBlock } from "@/components/ui";
import { SpinnerIcon } from "@/components/ui/icons";
import { LIGHTING_NOTE, ROUTE_PATHS } from "@/constants";
import { hexToRgb } from "@/utils";

export interface ColourDetailProps {
  colour: Colour;
  isFavourite: boolean;
  isSaving: boolean;
  onToggleFavourite: (id: string) => void;
  onClose: () => void;
}

// Dialog on larger screens, bottom sheet on mobile.
export const ColourDetail = ({
  colour,
  isFavourite,
  isSaving,
  onToggleFavourite,
  onClose,
}: ColourDetailProps) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const rows = [
    { label: "HEX", value: colour.hex },
    { label: "RGB", value: hexToRgb(colour.hex) },
    { label: "Brand code", value: colour.code },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      <button
        type="button"
        aria-label="Close details"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-ink/45 enter-fade"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="colour-detail-title"
        className="relative flex max-h-[92vh] w-full flex-col overflow-y-auto rounded-t-3xl bg-surface shadow-lg sm:max-w-[480px] sm:rounded-3xl max-sm:enter-sheet sm:enter-pop"
      >
        <ColourBlock
          hex={colour.hex}
          className="h-[160px] w-full flex-none rounded-none"
        />
        <button
          type="button"
          aria-label="Close details"
          onClick={onClose}
          className="absolute top-3 right-3 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/90 shadow-xs focus-visible:shadow-ring focus-visible:outline-none"
        >
          <X className="size-5" />
        </button>
        <div className="flex flex-col gap-4 p-6">
          <div className="flex flex-col gap-0.5">
            <h2
              id="colour-detail-title"
              className="font-display text-[26px] leading-8"
            >
              {colour.name}
            </h2>
            <span className="text-body-sm text-ink-soft">
              {colour.brand} · {colour.family}
            </span>
          </div>

          <dl className="flex flex-col">
            {rows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between border-b border-line py-2.5"
              >
                <dt className="text-body-sm text-ink-soft">{row.label}</dt>
                <dd className="font-mono text-body-sm font-medium">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-col gap-1.5">
            <b className="text-body-sm font-bold">Available finishes</b>
            <div className="flex flex-wrap gap-1.5">
              {colour.finishes.map((finish) => (
                <span
                  key={finish}
                  className="rounded-md bg-linen px-2 py-1 text-caption font-semibold text-ink-soft"
                >
                  {finish}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <b className="text-body-sm font-bold">Works well in</b>
            <div className="flex flex-wrap gap-1.5">
              {colour.categories.map((room) => (
                <span
                  key={room}
                  className="rounded-md bg-peach px-2 py-1 text-caption font-semibold text-peach-ink"
                >
                  {room}
                </span>
              ))}
            </div>
          </div>

          <p className="rounded-xl bg-info-tint px-4 py-3 text-body-sm text-ink-soft">
            {LIGHTING_NOTE}
          </p>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <ButtonLink to={ROUTE_PATHS.upload} size="lg" className="flex-1">
              Use in a project
            </ButtonLink>
            <Button
              variant="outline"
              size="lg"
              aria-pressed={isFavourite}
              disabled={isSaving}
              aria-busy={isSaving}
              onClick={() => onToggleFavourite(colour.id)}
            >
              {isSaving ? (
                <SpinnerIcon />
              ) : (
                <Heart
                  className={`size-5 ${isFavourite ? "fill-current" : ""}`}
                />
              )}
              {isFavourite ? "Saved" : "Save"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
