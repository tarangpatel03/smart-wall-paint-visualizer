import type { PaintController } from '@/hooks/usePaintPreview'
import { AdjustControls } from '@/pages/ColourPreview/components/AdjustControls'
import { AppliedColours } from '@/pages/ColourPreview/components/AppliedColours'
import { ColourPicker } from '@/pages/ColourPreview/components/ColourPicker'
import { SelectedColourInfo } from '@/pages/ColourPreview/components/SelectedColourInfo'
import { WallPicker } from '@/pages/ColourPreview/components/WallPicker'
import type { PaintSheetTab } from '@/types/paint.type'
import type { Wall } from '@/types/wall.type'
import { getAppliedColours, getWallColour } from '@/utils/paint.util'

export interface PaintPanelProps {
  walls: Wall[]
  paint: PaintController
  // When set, only that tab's parts show. The desktop panel shows every part.
  tab?: PaintSheetTab
}

export const PaintPanel = ({ walls, paint, tab }: PaintPanelProps) => {
  const { trial } = paint
  const selected = getWallColour(trial, trial.selectedWallId)
  const applied = getAppliedColours(trial, walls)
  const appliedTo = trial.isDualTone ? (walls.find((wall) => wall.id === trial.selectedWallId)?.name ?? '') : 'All walls'
  const show = (name: PaintSheetTab) => tab === undefined || tab === name

  return (
    <div className="flex flex-col gap-6">
      {show('colours') && (
        <ColourPicker
          colours={paint.colours}
          selectedId={selected.id}
          search={paint.search}
          brand={paint.brand}
          list={paint.list}
          favouriteIds={paint.favouriteIds}
          hasFilters={paint.hasFilters}
          onSearchChange={paint.setSearch}
          onBrandChange={paint.setBrand}
          onListChange={paint.setList}
          onSelect={paint.chooseColour}
          onToggleFavourite={paint.toggleFavourite}
          onClearFilters={paint.clearFilters}
        />
      )}
      {show('controls') && (
        <>
          <SelectedColourInfo colour={selected} trial={trial} appliedTo={appliedTo} />
          <AdjustControls
            trial={trial}
            availableFinishes={selected.finishes}
            onOpacityChange={paint.setOpacity}
            onFinishChange={paint.setFinish}
            onBrightnessChange={paint.setBrightness}
          />
        </>
      )}
      {show('walls') && (
        <>
          <WallPicker
            walls={walls}
            trial={trial}
            onToggleDualTone={paint.toggleDualTone}
            onSelectWall={paint.selectWall}
          />
          <AppliedColours items={applied} />
        </>
      )}
    </div>
  )
}
