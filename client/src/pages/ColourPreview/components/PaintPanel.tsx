import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import type { Wall } from "@shared";

import { Button } from "@/components/ui";
import type { PaintController } from "@/hooks";
import { ColourPicker } from "./ColourPicker";
import { SectionCard } from "./SectionCard";
import { getQuickColours, getWallColour, getWallSettings } from "@/utils";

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
  const [isBrowsing, setIsBrowsing] = useState(false);
  const selectedWall = walls.find((wall) => wall.id === trial.selectedWallId);
  const selected = getWallColour(paint.allColours, trial, trial.selectedWallId);

  // The picker also shows a colour loading error, with its retry button.
  if (isBrowsing || paint.isColoursError)
    return (
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsBrowsing(false)}
          >
            <ArrowLeft className="size-4" />
            Back
          </Button>
          <span className="truncate text-body-sm text-ink-soft">
            Choosing for <b>{selectedWall?.name}</b>
          </span>
        </div>
        <ColourPicker
          colours={paint.colours}
          isLoading={paint.isColoursLoading}
          isError={paint.isColoursError}
          selectedId={selected?.id ?? ""}
          search={paint.search}
          brand={paint.brand}
          list={paint.list}
          favouriteIds={paint.favouriteIds}
          savingFavouriteIds={paint.savingFavouriteIds}
          hasFilters={paint.hasFilters}
          onSearchChange={paint.setSearch}
          onBrandChange={paint.setBrand}
          onListChange={paint.setList}
          onSelect={paint.chooseColour}
          onToggleFavourite={paint.toggleFavourite}
          onClearFilters={paint.clearFilters}
          onRetry={paint.retryColours}
        />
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
        {walls.map((wall) => (
          <SectionCard
            key={wall.id}
            wall={wall}
            colour={getWallColour(paint.allColours, trial, wall.id)}
            settings={getWallSettings(trial, wall.id)}
            quickColours={quickColours}
            isOpen={wall.id === trial.selectedWallId}
            onOpen={() => paint.selectWall(wall.id)}
            onChooseColour={paint.chooseColour}
            onBrowse={() => setIsBrowsing(true)}
            onChange={paint.changeWallSettings}
          />
        ))}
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
