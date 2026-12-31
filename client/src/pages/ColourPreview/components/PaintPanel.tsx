import type { Wall } from "@shared";

import type { PaintController } from "@/hooks";
import { FINISHES } from "@/constants";
import { AdjustControls } from "./AdjustControls";
import { AppliedColours } from "./AppliedColours";
import { ColourPicker } from "./ColourPicker";
import { SelectedColourInfo } from "./SelectedColourInfo";
import { WallPicker } from "./WallPicker";
import type { PaintSheetTab } from "@/types";
import { getAppliedColours, getWallColour } from "@/utils";

export interface PaintPanelProps {
  walls: Wall[];
  paint: PaintController;
  // Where "Edit walls" goes.
  editWallsPath: string;
  // When set, only that tab's parts show. The desktop panel shows every part.
  tab?: PaintSheetTab;
}

export const PaintPanel = ({
  walls,
  paint,
  editWallsPath,
  tab,
}: PaintPanelProps) => {
  const { trial } = paint;
  const selected = getWallColour(paint.allColours, trial, trial.selectedWallId);
  const applied = getAppliedColours(paint.allColours, trial, walls);
  const appliedTo = trial.isDualTone
    ? (walls.find((wall) => wall.id === trial.selectedWallId)?.name ?? "")
    : "All walls";
  const show = (name: PaintSheetTab) => tab === undefined || tab === name;

  return (
    <div className="flex flex-col gap-6">
      {show("colours") && (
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
      )}
      {show("controls") && (
        <>
          {selected && (
            <SelectedColourInfo
              colour={selected}
              trial={trial}
              appliedTo={appliedTo}
            />
          )}
          <AdjustControls
            trial={trial}
            availableFinishes={
              selected?.finishes ?? FINISHES.map((finish) => finish.name)
            }
            onOpacityChange={paint.setOpacity}
            onFinishChange={paint.setFinish}
            onBrightnessChange={paint.setBrightness}
          />
        </>
      )}
      {show("walls") && (
        <>
          <WallPicker
            walls={walls}
            colours={paint.allColours}
            trial={trial}
            editWallsPath={editWallsPath}
            onToggleDualTone={paint.toggleDualTone}
            onSelectWall={paint.selectWall}
          />
          <AppliedColours items={applied} />
        </>
      )}
    </div>
  );
};
