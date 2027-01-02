import { CloudOff, ImageOff } from "lucide-react";
import { generatePath, useNavigate, useParams } from "react-router";

import {
  Button,
  ButtonLink,
  ConfirmModal,
  EmptyState,
  HighlightWord,
  PaintDropLoader,
  ProjectHeader,
  Skeleton,
  Toast,
} from "@/components/ui";
import { MISSING_PHOTO, ROUTE_PATHS } from "@/constants";
import { useWallSelection } from "@/hooks";
import {
  AnalysisStatus,
  BrushSizeControl,
  CanvasHint,
  DetectedAreas,
  DraftBar,
  MergeBar,
  WallActionBar,
  WallCanvas,
  WallList,
  WallListSheet,
  WallToolbar,
} from "./components";

const WallSelection = () => {
  const navigate = useNavigate();
  const { projectId = "" } = useParams();
  const selection = useWallSelection(projectId);
  const { project } = selection;

  const handleContinue = () =>
    selection.saveAndContinue(() =>
      navigate(generatePath(ROUTE_PATHS.colourPreview, { projectId })),
    );

  const renderEditor = () => {
    if (selection.isLoading)
      return (
        <div className="relative">
          <Skeleton className="aspect-[8/5] w-full" rounded="lg" />
          <PaintDropLoader
            label="Loading your photo…"
            className="absolute inset-0"
          />
        </div>
      );
    if (selection.isError || !project)
      return (
        <EmptyState
          icon={CloudOff}
          family="rose"
          title="Couldn't open this project"
          description="Check your connection and try again, or start again with a new photo."
        >
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="outline" onClick={selection.retry}>
              Try again
            </Button>
            <ButtonLink to={ROUTE_PATHS.upload}>Upload a new photo</ButtonLink>
          </div>
        </EmptyState>
      );

    if (selection.isPhotoMissing)
      return (
        <EmptyState icon={ImageOff} family="rose" {...MISSING_PHOTO}>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="outline" onClick={selection.retryPhoto}>
              Try again
            </Button>
            <ButtonLink to={ROUTE_PATHS.upload}>Upload a new photo</ButtonLink>
          </div>
        </EmptyState>
      );

    const sidePanel = (
      <div className="flex flex-col gap-6">
        <DetectedAreas
          segments={selection.segments}
          walls={selection.walls}
          isSegmenting={selection.isSegmenting}
          isError={selection.isSegmentError}
          progress={selection.segmentProgress}
          showAreas={selection.showAreas}
          onRetry={selection.retrySegments}
          onToggleSegment={selection.toggleSegmentWall}
          onToggleShowAreas={selection.toggleShowAreas}
        />
        <WallList
          walls={selection.walls}
          selectedId={selection.selectedId}
          renamingId={selection.renamingId}
          mergingId={selection.mergingWall?.id ?? null}
          onAddWall={selection.startNewWall}
          onSelect={selection.selectWall}
          onMerge={selection.startMerge}
          onToggleHidden={selection.toggleHidden}
          onStartRename={selection.startRename}
          onFinishRename={selection.finishRename}
          onDelete={selection.deleteWall}
          onClearAll={selection.openClear}
        />
      </div>
    );

    return (
      <>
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
            {(selection.tool === "brush" || selection.tool === "eraser") && (
              <BrushSizeControl
                value={selection.brushSize}
                onChange={selection.setBrushSize}
              />
            )}
            <div className="relative">
              <WallCanvas
                imageUrl={project.imageUrl}
                imageWidth={project.imageWidth}
                imageHeight={project.imageHeight}
                walls={selection.walls}
                segments={selection.segments}
                showAreas={selection.showAreas}
                selectedId={selection.selectedId}
                tool={selection.tool}
                draft={selection.draft}
                brushSize={selection.brushSize}
                view={selection.view}
                onAddDraftPoint={selection.addDraftPoint}
                onCloseDraft={selection.closeDraft}
                onStroke={selection.addStroke}
                onErase={selection.eraseStroke}
                onMovePoint={selection.movePoint}
                onInsertPoint={selection.insertPoint}
                onSelectWall={selection.selectWall}
                onPan={selection.panBy}
                onImageError={selection.markPhotoMissing}
              />
              {selection.isSegmenting && (
                <AnalysisStatus progress={selection.segmentProgress} />
              )}
            </div>
            {selection.mergingWall ? (
              <MergeBar
                wallName={selection.mergingWall.name}
                onCancel={selection.cancelMerge}
              />
            ) : selection.draft.length > 0 ? (
              <DraftBar
                pointCount={selection.draft.length}
                onCancel={selection.cancelDraft}
                onClose={selection.closeDraft}
              />
            ) : (
              <CanvasHint
                tool={selection.tool}
                hasWalls={selection.walls.length > 0}
                isDetected={selection.isDetectedSelected}
              />
            )}
            <div className="lg:hidden">
              <WallListSheet wallCount={selection.walls.length}>
                {sidePanel}
              </WallListSheet>
            </div>
          </div>
          <aside className="hidden rounded-2xl bg-surface p-4 shadow-[inset_0_0_0_1.5px_var(--color-line)] lg:block">
            {sidePanel}
          </aside>
        </div>

        <WallActionBar
          wallCount={selection.walls.length}
          canContinue={selection.canContinue}
          isSaving={selection.isSaving}
          hasSaveError={selection.hasSaveError}
          onContinue={handleContinue}
        />
      </>
    );
  };

  return (
    <div className="page-container flex flex-col gap-6 pt-6 pb-16 md:gap-4 md:pt-5 md:pb-[72px]">
      <ProjectHeader
        currentIndex={1}
        stepperClassName="lg:w-[320px] xl:w-[360px]"
        title={
          <>
            Select your <HighlightWord tone="butter">walls</HighlightWord>
          </>
        }
        description="Outline each wall you want to paint. You can add more than one."
      />

      {renderEditor()}

      {selection.isClearOpen && (
        <ConfirmModal
          titleId="clear-walls-title"
          title="Clear all sections?"
          description={
            selection.walls.length === 1
              ? "The section and its points will be removed. You can undo this straight after."
              : `All ${selection.walls.length} sections and their points will be removed. You can undo this straight after.`
          }
          cancelLabel="Keep sections"
          confirmLabel="Clear all"
          onConfirm={selection.clearAll}
          onClose={selection.closeClear}
        />
      )}
      {selection.undoMessage && (
        <Toast
          message={selection.undoMessage}
          onUndo={selection.undo}
          onDismiss={selection.dismissUndo}
        />
      )}
      {selection.notice && (
        <Toast message={selection.notice} onDismiss={selection.dismissNotice} />
      )}
    </div>
  );
};

export default WallSelection;
