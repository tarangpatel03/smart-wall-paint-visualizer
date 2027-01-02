import { CloudOff } from "lucide-react";
import { generatePath, Navigate, useNavigate, useParams } from "react-router";

import {
  Button,
  ButtonLink,
  EmptyState,
  HighlightWord,
  PaintDropLoader,
  ProjectHeader,
  Skeleton,
  Toast,
} from "@/components/ui";
import { PAINT_TOAST_MESSAGES, ROUTE_PATHS } from "@/constants";
import { useLeaveWarning, usePaintPreview } from "@/hooks";
import {
  CompareToggle,
  LeaveModal,
  LightingNote,
  PaintActionBar,
  PaintCanvas,
  PaintPanel,
  PaintSheet,
  TrialTabs,
} from "./components";

const ColourPreview = () => {
  const navigate = useNavigate();
  const { projectId = "" } = useParams();
  const paint = usePaintPreview(projectId);
  const { walls } = paint;
  const editWallsPath = generatePath(ROUTE_PATHS.wallSelection, { projectId });

  const blocker = useLeaveWarning(paint.hasChanges);

  // On a failed save the popup closes, so the user sees why they are still here.
  const handleSaveAndLeave = async () => {
    if (await paint.save()) blocker.proceed?.();
    else blocker.reset?.();
  };

  // Without a visible wall there is nothing to paint.
  if (paint.project && walls.length === 0)
    return <Navigate to={editWallsPath} replace />;

  const toastMessage =
    paint.status === "idle" ? null : PAINT_TOAST_MESSAGES[paint.status];

  const renderWorkspace = () => {
    if (paint.isProjectLoading)
      return (
        <div className="relative">
          <Skeleton className="aspect-[8/5] w-full" rounded="lg" />
          <PaintDropLoader
            label="Mixing your colours…"
            className="absolute inset-0"
          />
        </div>
      );
    if (paint.isProjectError || !paint.project)
      return (
        <EmptyState
          icon={CloudOff}
          family="rose"
          title="Couldn't open this project"
          description="Check your connection and try again, or start again with a new photo."
        >
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="outline" onClick={paint.retryProject}>
              Try again
            </Button>
            <ButtonLink to={ROUTE_PATHS.upload}>Upload a new photo</ButtonLink>
          </div>
        </EmptyState>
      );

    const actionBarProps = {
      status: paint.status,
      hasChanges: paint.hasChanges,
      isSaved: paint.isSaved,
      isReady: paint.isReady,
      onBack: () => navigate(editWallsPath),
      onDownload: paint.download,
      onSave: () => void paint.save(),
    };

    return (
      <>
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_400px]">
          <div className="flex min-w-0 flex-col gap-3 md:gap-4">
            <TrialTabs
              trials={paint.trials}
              colours={paint.allColours}
              activeId={paint.trial.id}
              walls={walls}
              onSelect={paint.setActiveId}
              onAdd={paint.addTrial}
            />
            <CompareToggle
              mode={paint.compareMode}
              zoom={paint.view.zoom}
              isPanning={paint.isPanning}
              onChangeMode={paint.setCompareMode}
              onZoomIn={paint.zoomIn}
              onZoomOut={paint.zoomOut}
              onFit={paint.fitView}
              onTogglePan={paint.togglePan}
            />
            <PaintCanvas
              imageUrl={paint.project.imageUrl}
              imageWidth={paint.project.imageWidth}
              imageHeight={paint.project.imageHeight}
              walls={walls}
              colours={paint.allColours}
              trial={paint.trial}
              compareMode={paint.compareMode}
              view={paint.view}
              isPanning={paint.isPanning}
              onPan={paint.panBy}
              canvasRef={paint.canvasRef}
              onPainted={paint.setIsPainted}
              onChangeCorners={(corners) => paint.changePattern({ corners })}
            />
            {/* Ordered after the zoom row, which moves below the photo on phones. */}
            <div className="flex flex-col gap-3 max-sm:order-2 md:gap-4">
              <LightingNote />
              <div className="lg:hidden">
                <PaintSheet
                  walls={walls}
                  paint={paint}
                  editWallsPath={editWallsPath}
                />
              </div>
            </div>
          </div>
          <aside className="hidden max-h-[calc(100vh-11rem)] flex-col rounded-2xl bg-surface shadow-[inset_0_0_0_1.5px_var(--color-line)] lg:sticky lg:top-4 lg:flex">
            <div className="min-h-0 overflow-y-auto p-4">
              <PaintPanel
                walls={walls}
                paint={paint}
                editWallsPath={editWallsPath}
              />
            </div>
            <PaintActionBar {...actionBarProps} isPanel />
          </aside>
        </div>

        <PaintActionBar {...actionBarProps} />
      </>
    );
  };

  return (
    <div className="page-container flex flex-col gap-3 pt-4 pb-16 md:gap-4 md:pt-5 md:pb-[72px]">
      <ProjectHeader
        isTightOnPhones
        currentIndex={2}
        stepperClassName="lg:w-[360px] xl:w-[400px]"
        title={
          <>
            Try your <HighlightWord tone="butter">colours</HighlightWord>
          </>
        }
        description="Pick a colour, choose the wall, then compare with your original photo."
      />

      {renderWorkspace()}

      {blocker.state === "blocked" && (
        <LeaveModal
          isReady={paint.isReady && paint.status !== "saving"}
          onLeave={blocker.proceed}
          onKeepEditing={blocker.reset}
          onSaveAndLeave={() => void handleSaveAndLeave()}
        />
      )}
      {paint.favouriteError ? (
        <Toast
          isRaised
          message={paint.favouriteError}
          onDismiss={paint.dismissFavouriteError}
        />
      ) : (
        toastMessage && (
          <Toast
            isRaised
            message={toastMessage}
            onDismiss={paint.dismissStatus}
          />
        )
      )}
    </div>
  );
};

export default ColourPreview;
