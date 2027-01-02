import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import type { Wall } from "@shared";

import { Button } from "@/components/ui";
import type { PaintController } from "@/hooks";
import { ColourPicker } from "./ColourPicker";
import { PatternPicker } from "./PatternPicker";
import { SectionCard } from "./SectionCard";
import {
  getQuickColours,
  getWallColour,
  getWallColourId,
  getWallSettings,
} from "@/utils";

export interface PaintPanelProps {
  walls: Wall[];
  paint: PaintController;
  // Where "Edit walls" goes.
  editWallsPath: string;
}

export const PaintPanel = ({
  walls,
  paint,
  editWallsPath,
}: PaintPanelProps) => {
  const { trial } = paint;
  const [browsing, setBrowsing] = useState<
    "colour" | "pattern" | "patternColour" | null
  >(null);
  const selectedWall = walls.find((wall) => wall.id === trial.selectedWallId);
  const selected = getWallColour(paint.allColours, trial, trial.selectedWallId);
  const motifColourId =
    trial.wallPatterns?.[trial.selectedWallId]?.colourId ?? "";
  const isMotifColour = browsing === "patternColour";

  // The picker also shows a colour loading error, with its retry button.
  if (browsing || paint.isColoursError)
    return (
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setBrowsing(null)}>
            <ArrowLeft className="size-4" />
            Back
          </Button>
          <span className="truncate text-body-sm text-ink-soft">
            {isMotifColour ? "Pattern colour for" : "Choosing for"}{" "}
            <b>{selectedWall?.name}</b>
          </span>
        </div>
        {browsing === "pattern" && !paint.isColoursError ? (
          <PatternPicker paint={paint} />
        ) : (
          <ColourPicker
            colours={paint.colours}
            isLoading={paint.isColoursLoading}
            isError={paint.isColoursError}
            selectedId={isMotifColour ? motifColourId : (selected?.id ?? "")}
            search={paint.search}
            brand={paint.brand}
            list={paint.list}
            favouriteIds={paint.favouriteIds}
            savingFavouriteIds={paint.savingFavouriteIds}
            hasFilters={paint.hasFilters}
            onSearchChange={paint.setSearch}
            onBrandChange={paint.setBrand}
            onListChange={paint.setList}
            onSelect={
              isMotifColour
                ? (colourId) => paint.changePattern({ colourId })
                : paint.chooseColour
            }
            onToggleFavourite={paint.toggleFavourite}
            onClearFilters={paint.clearFilters}
            onRetry={paint.retryColours}
          />
        )}
      </div>
    );

  const quickColours = getQuickColours(
    paint.allColours,
    selected,
    paint.favouriteIds,
  );

  return (
    <div className="flex flex-col gap-3">
      <ul className="flex flex-col gap-3">
        {walls.map((wall) => {
          const wallPattern = trial.wallPatterns?.[wall.id];
          return (
            <SectionCard
              key={wall.id}
              wall={wall}
              colour={getWallColour(paint.allColours, trial, wall.id)}
              isUnpainted={getWallColourId(trial, wall.id) === ""}
              settings={getWallSettings(trial, wall.id)}
              quickColours={quickColours}
              isOpen={wall.id === trial.selectedWallId}
              onOpen={() => paint.selectWall(wall.id)}
              onChooseColour={paint.chooseColour}
              onBrowse={() => setBrowsing("colour")}
              onChange={paint.changeWallSettings}
              wallPattern={wallPattern}
              pattern={paint.allPatterns.find(
                (item) => item.id === wallPattern?.patternId,
              )}
              quickPatternColours={getQuickColours(
                paint.allColours,
                paint.allColours.find((item) => item.id === motifColourId),
                paint.favouriteIds,
              )}
              onBrowsePatterns={() => setBrowsing("pattern")}
              onRemovePattern={paint.removePattern}
              onChangePattern={paint.changePattern}
              onBrowsePatternColours={() => setBrowsing("patternColour")}
              onResetCorners={paint.resetCorners}
            />
          );
        })}
      </ul>
      <Link
        to={editWallsPath}
        className="self-center text-body-sm font-bold text-brand-700 underline underline-offset-[3px] focus-visible:shadow-ring focus-visible:outline-none"
      >
        Edit walls
      </Link>
    </div>
  );
};
