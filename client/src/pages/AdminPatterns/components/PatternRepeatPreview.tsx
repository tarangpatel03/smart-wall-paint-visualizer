import type { PatternKind } from "@shared";

import { PATTERN_PREVIEW_PRINT, PATTERN_PREVIEW_WALL } from "@/constants";

export interface PatternRepeatPreviewProps {
  kind: PatternKind;
  // Empty until an image is picked.
  url: string;
}

export const PatternRepeatPreview = ({
  kind,
  url,
}: PatternRepeatPreviewProps) => {
  const image = `url("${url}")`;

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-body-sm font-semibold">Repeat preview</span>
      <div
        role="img"
        aria-label="The pattern repeated on a sample wall"
        style={{ backgroundColor: PATTERN_PREVIEW_WALL }}
        className="flex h-60 items-center justify-center overflow-hidden rounded-2xl ring-1 ring-line"
      >
        {!url ? (
          <span className="text-body-sm text-ink-soft">No image yet</span>
        ) : (
          // A motif is printed in one colour, cut out by the tile's transparency.
          <span
            style={
              kind === "motif"
                ? {
                    backgroundColor: PATTERN_PREVIEW_PRINT,
                    maskImage: image,
                    maskSize: "64px auto",
                  }
                : { backgroundImage: image, backgroundSize: "64px auto" }
            }
            className="size-full"
          />
        )}
      </div>
    </div>
  );
};
