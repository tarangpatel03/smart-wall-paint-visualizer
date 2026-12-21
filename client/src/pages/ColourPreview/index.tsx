import { Navigate, useLocation, useNavigate } from "react-router";

import { HighlightWord } from "@/components/ui/HighlightWord";
import { StepProgress } from "@/components/ui/StepProgress";
import { Toast } from "@/components/ui/Toast";
import { ROUTE_PATHS } from "@/constants/navigation.constant";
import { PAINT_TOAST_MESSAGES } from "@/constants/paint.constant";
import { PROJECT_STEPS } from "@/constants/upload.constant";
import { usePaintPreview } from "@/hooks/usePaintPreview";
import { CompareToggle } from "./components/CompareToggle";
import { LeaveModal } from "./components/LeaveModal";
import { LightingNote } from "./components/LightingNote";
import { PaintActionBar } from "./components/PaintActionBar";
import { PaintCanvas } from "./components/PaintCanvas";
import { PaintPanel } from "./components/PaintPanel";
import { PaintSheet } from "./components/PaintSheet";
import { TrialTabs } from "./components/TrialTabs";
import type { ColourPreviewState } from "@/types/paint.type";

const ColourPreview = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const walls = (location.state as ColourPreviewState | null)?.walls ?? [];
  const paint = usePaintPreview(walls);

  const goBack = () => navigate(ROUTE_PATHS.wallSelection);

  const handleBack = () => {
    if (paint.hasChanges) paint.setIsLeaveOpen(true);
    else goBack();
  };

  const handleSaveAndLeave = () => {
    paint.setIsLeaveOpen(false);
    paint.save(goBack);
  };

  // Without walls from the previous step there is nothing to paint.
  if (walls.length === 0) return <Navigate to={ROUTE_PATHS.wallSelection} replace />;

  const toastMessage =
    paint.status === "idle" ? null : PAINT_TOAST_MESSAGES[paint.status];

  return (
    <div className="page-container flex flex-col gap-6 pt-6 pb-16 md:pt-8 md:pb-[72px]">
      <StepProgress steps={PROJECT_STEPS} currentIndex={2} />

      <section className="flex flex-col gap-2">
        <h1 className="font-display text-h3 md:text-h2">
          Try your <HighlightWord tone="butter">colours</HighlightWord>
        </h1>
        <p className="max-w-[640px] text-body-lg text-ink-soft">
          Pick a colour, choose the wall, then compare with your original photo.
        </p>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_400px]">
        <div className="flex min-w-0 flex-col gap-4">
          <TrialTabs
            trials={paint.trials}
            activeId={paint.trial.id}
            walls={walls}
            onSelect={paint.setActiveId}
            onAdd={paint.addTrial}
          />
          <CompareToggle
            mode={paint.compareMode}
            zoom={paint.zoom}
            onChangeMode={paint.setCompareMode}
            onZoomIn={paint.zoomIn}
            onZoomOut={paint.zoomOut}
            onFit={paint.fitView}
          />
          <PaintCanvas
            walls={walls}
            trial={paint.trial}
            compareMode={paint.compareMode}
            zoom={paint.zoom}
            isLoading={paint.isLoading}
          />
          <LightingNote />
          <div className="lg:hidden">
            <PaintSheet walls={walls} paint={paint} />
          </div>
        </div>
        <aside className="hidden max-h-[calc(100vh-120px)] overflow-y-auto rounded-2xl bg-surface p-4 shadow-[inset_0_0_0_1.5px_var(--color-line)] lg:sticky lg:top-24 lg:block">
          <PaintPanel walls={walls} paint={paint} />
        </aside>
      </div>

      <PaintActionBar
        status={paint.status}
        hasChanges={paint.hasChanges}
        onBack={handleBack}
        onDownload={paint.download}
        onSave={() => paint.save()}
      />

      {paint.isLeaveOpen && (
        <LeaveModal
          onLeave={goBack}
          onKeepEditing={() => paint.setIsLeaveOpen(false)}
          onSaveAndLeave={handleSaveAndLeave}
        />
      )}
      {toastMessage && (
        <Toast message={toastMessage} onDismiss={paint.dismissStatus} />
      )}
    </div>
  );
};

export default ColourPreview;
