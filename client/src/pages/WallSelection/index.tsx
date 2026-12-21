import { useNavigate } from 'react-router'

import { HighlightWord } from '@/components/ui/HighlightWord'
import { StepProgress } from '@/components/ui/StepProgress'
import { Toast } from '@/components/ui/Toast'
import { ROUTE_PATHS } from '@/constants/navigation.constant'
import { PROJECT_STEPS } from '@/constants/upload.constant'
import { useWallSelection } from '@/hooks/useWallSelection'
import type { ColourPreviewState } from '@/types/paint.type'
import { BrushSizeControl } from '@/pages/WallSelection/components/BrushSizeControl'
import { CanvasHint } from '@/pages/WallSelection/components/CanvasHint'
import { ClearWallsModal } from '@/pages/WallSelection/components/ClearWallsModal'
import { DraftBar } from '@/pages/WallSelection/components/DraftBar'
import { WallActionBar } from '@/pages/WallSelection/components/WallActionBar'
import { WallCanvas } from '@/pages/WallSelection/components/WallCanvas'
import { WallList } from '@/pages/WallSelection/components/WallList'
import { WallListSheet } from '@/pages/WallSelection/components/WallListSheet'
import { WallToolbar } from '@/pages/WallSelection/components/WallToolbar'

const WallSelection = () => {
  const navigate = useNavigate()
  const selection = useWallSelection()

  const handleContinue = () => {
    if (!selection.tryContinue()) return
    const state: ColourPreviewState = { walls: selection.walls.filter((wall) => !wall.isHidden) }
    navigate(ROUTE_PATHS.colourPreview, { state })
  }

  const wallList = (
    <WallList
      walls={selection.walls}
      selectedId={selection.selectedId}
      renamingId={selection.renamingId}
      onAddWall={selection.startNewWall}
      onSelect={selection.selectWall}
      onToggleHidden={selection.toggleHidden}
      onStartRename={selection.startRename}
      onFinishRename={selection.finishRename}
      onDelete={selection.deleteWall}
      onClearAll={selection.openClear}
    />
  )

  return (
    <div className="page-container flex flex-col gap-6 pt-6 pb-16 md:pt-8 md:pb-[72px]">
      <StepProgress steps={PROJECT_STEPS} currentIndex={1} />

      <section className="flex flex-col gap-2">
        <h1 className="font-display text-h3 md:text-h2">
          Select your <HighlightWord tone="butter">walls</HighlightWord>
        </h1>
        <p className="max-w-[640px] text-body-lg text-ink-soft">
          Outline each wall you want to paint. You can add more than one.
        </p>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_360px]">
        <div className="flex min-w-0 flex-col gap-4">
          <WallToolbar
            tool={selection.tool}
            zoom={selection.view.zoom}
            onChooseTool={selection.chooseTool}
            onZoomIn={selection.zoomIn}
            onZoomOut={selection.zoomOut}
            onFit={selection.fitView}
          />
          {(selection.tool === 'brush' || selection.tool === 'eraser') && (
            <BrushSizeControl value={selection.brushSize} onChange={selection.setBrushSize} />
          )}
          <WallCanvas
            walls={selection.walls}
            selectedId={selection.selectedId}
            tool={selection.tool}
            draft={selection.draft}
            brushSize={selection.brushSize}
            view={selection.view}
            onAddDraftPoint={selection.addDraftPoint}
            onCloseDraft={selection.closeDraft}
            onStroke={selection.addStroke}
            onErase={selection.eraseAt}
            onMovePoint={selection.movePoint}
            onInsertPoint={selection.insertPoint}
            onSelectWall={selection.selectWall}
            onPan={selection.panBy}
          />
          {selection.draft.length > 0 ? (
            <DraftBar
              pointCount={selection.draft.length}
              onCancel={selection.cancelDraft}
              onClose={selection.closeDraft}
            />
          ) : (
            <CanvasHint tool={selection.tool} hasWalls={selection.walls.length > 0} />
          )}
          <div className="lg:hidden">
            <WallListSheet wallCount={selection.walls.length}>{wallList}</WallListSheet>
          </div>
        </div>
        <aside className="hidden rounded-2xl bg-surface p-4 shadow-[inset_0_0_0_1.5px_var(--color-line)] lg:block">
          {wallList}
        </aside>
      </div>

      <WallActionBar
        wallCount={selection.walls.length}
        showWarning={selection.showWarning}
        onContinue={handleContinue}
      />

      {selection.isClearOpen && (
        <ClearWallsModal
          wallCount={selection.walls.length}
          onConfirm={selection.clearAll}
          onClose={selection.closeClear}
        />
      )}
      {selection.undoMessage && (
        <Toast message={selection.undoMessage} onUndo={selection.undo} onDismiss={selection.dismissUndo} />
      )}
    </div>
  )
}

export default WallSelection
