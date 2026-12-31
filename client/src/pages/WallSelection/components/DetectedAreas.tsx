import type { Wall } from "@shared";

import { Alert, Button, Switch } from "@/components/ui";
import { SEGMENT_AREA_COLOURS } from "@/constants";
import type { Segment } from "@/types";
import { getSegmentName, getWallShapes } from "@/utils";

export interface DetectedAreasProps {
  segments: Segment[];
  walls: Wall[];
  isSegmenting: boolean;
  isError: boolean;
  progress: number;
  showAreas: boolean;
  onRetry: () => void;
  onToggleSegment: (label: string) => void;
  onToggleShowAreas: () => void;
}

// Areas the model found in the photo. Tapping one adds its whole area as a wall.
export const DetectedAreas = ({
  segments,
  walls,
  isSegmenting,
  isError,
  progress,
  showAreas,
  onRetry,
  onToggleSegment,
  onToggleShowAreas,
}: DetectedAreasProps) => {
  const renderBody = () => {
    if (isSegmenting)
      return (
        <p role="status" className="text-body-sm text-ink-soft">
          {progress > 0 && progress < 100
            ? `Analysing your room… (${Math.round(progress)}%)`
            : "Analysing your room…"}
        </p>
      );
    if (isError)
      return (
        <Alert variant="error" title="Couldn't analyse this photo">
          <span className="flex flex-col items-start gap-2">
            Draw your walls by hand.
            <Button variant="outline" size="sm" onClick={onRetry}>
              Try again
            </Button>
          </span>
        </Alert>
      );
    return (
      <>
        <p className="text-body-sm text-ink-soft">
          {segments.length === 1
            ? "1 area found. Tap one to paint all of it."
            : `${segments.length} areas found. Tap one to paint all of it.`}
        </p>
        <ul className="flex flex-wrap gap-2">
          {segments.map((segment, index) => {
            const isAdded = walls.some((wall) =>
              getWallShapes(wall).some(
                (shape) =>
                  shape.kind === "segment" && shape.label === segment.label,
              ),
            );
            return (
              <li key={segment.label}>
                <button
                  type="button"
                  aria-pressed={isAdded}
                  onClick={() => onToggleSegment(segment.label)}
                  className={`inline-flex h-9 cursor-pointer items-center gap-2 rounded-full px-3 text-body-sm font-bold focus-visible:shadow-ring focus-visible:outline-none ${
                    isAdded
                      ? "bg-brand-600 text-white"
                      : "bg-linen text-ink hover:bg-line"
                  }`}
                >
                  <span
                    aria-hidden
                    style={{
                      backgroundColor:
                        SEGMENT_AREA_COLOURS[
                          index % SEGMENT_AREA_COLOURS.length
                        ],
                    }}
                    className="size-3 rounded-full shadow-[0_0_0_2px_rgb(255_255_255/0.8)]"
                  />
                  {getSegmentName(segment.label)}
                </button>
              </li>
            );
          })}
        </ul>
        {segments.length > 0 && (
          <Switch checked={showAreas} onChange={onToggleShowAreas}>
            Show detected areas
          </Switch>
        )}
      </>
    );
  };

  return (
    <section aria-label="Detected areas" className="flex flex-col gap-3">
      <h2 className="font-display text-h5">Detected areas</h2>
      {renderBody()}
    </section>
  );
};
