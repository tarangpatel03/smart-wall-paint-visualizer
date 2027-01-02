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
}

export const PaintActionBar = ({
  status,
  hasChanges,
  isSaved,
  isReady,
  onBack,
  onDownload,
  onSave,
}: PaintActionBarProps) => {
  const isBusy = status === "saving";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="outline" onClick={onBack}>
        <ArrowLeft className="size-5" />
        Back
      </Button>
      <span
        aria-live="polite"
        className="ml-auto hidden text-body-sm text-ink-soft sm:inline"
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
