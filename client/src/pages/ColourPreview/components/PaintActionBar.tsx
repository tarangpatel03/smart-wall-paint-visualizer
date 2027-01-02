import { ArrowLeft, Download, Save } from "lucide-react";

import { Button } from "@/components/ui";
import { SpinnerIcon } from "@/components/ui/icons";
import type { PaintStatus } from "@/types";
import { getPaintStatusText } from "@/utils";

export interface PaintActionBarProps {
  status: PaintStatus;
  hasChanges: boolean;
  // The design has been saved at least once.
  isSaved: boolean;
  // The photo is painted, so it can be saved or downloaded.
  isReady: boolean;
  onBack: () => void;
  onDownload: () => void;
  onSave: () => void;
  // Footer of the side panel, which has its own "Edit walls" link instead of Back.
  isPanel?: boolean;
}

export const PaintActionBar = ({
  status,
  hasChanges,
  isSaved,
  isReady,
  onBack,
  onDownload,
  onSave,
  isPanel = false,
}: PaintActionBarProps) => {
  const isBusy = status === "saving";

  return (
    <div
      className={`flex flex-wrap items-center gap-3 ${
        isPanel
          ? "justify-end border-t-[1.5px] border-line px-4 py-3"
          : "sticky bottom-0 z-20 -mx-5 border-t-[1.5px] border-line bg-canvas px-5 py-3 md:-mx-10 md:px-10 lg:hidden"
      }`}
    >
      {!isPanel && (
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="size-5" />
          Back
        </Button>
      )}
      <span
        aria-live="polite"
        className={`text-body-sm text-ink-soft ${isPanel ? "w-full" : "ml-auto hidden sm:inline"}`}
      >
        {getPaintStatusText(hasChanges, isSaved, status)}
      </span>
      <Button
        variant="secondary"
        size="lg"
        disabled={isBusy || !isReady}
        onClick={onDownload}
        className="max-sm:ml-auto max-sm:px-4"
      >
        <Download className="size-5" />
        <span className="max-sm:sr-only">Download image</span>
      </Button>
      <Button size="lg" disabled={isBusy || !isReady} onClick={onSave}>
        {isBusy ? <SpinnerIcon /> : <Save className="size-5" />}
        {isBusy ? "Saving…" : "Save"}
      </Button>
    </div>
  );
};
