import { ArrowLeft, ArrowRight } from "lucide-react";

import { Alert, Button, ButtonLink } from "@/components/ui";
import { SpinnerIcon } from "@/components/ui/icons";
import { CONTINUE_WARNING, ROUTE_PATHS } from "@/constants";

export interface WallActionBarProps {
  wallCount: number;
  showWarning: boolean;
  isSaving: boolean;
  hasSaveError: boolean;
  onContinue: () => void;
}

export const WallActionBar = ({
  wallCount,
  showWarning,
  isSaving,
  hasSaveError,
  onContinue,
}: WallActionBarProps) => (
  <div className="flex flex-col gap-3">
    {showWarning && <Alert variant="error" title={CONTINUE_WARNING} />}
    {hasSaveError && (
      <Alert variant="error" title="We couldn't save your sections">
        Try again.
      </Alert>
    )}
    <div className="flex items-center gap-3">
      <ButtonLink to={ROUTE_PATHS.upload} variant="outline">
        <ArrowLeft className="size-5" />
        Back
      </ButtonLink>
      <span className="ml-auto hidden text-body-sm text-ink-soft sm:inline">
        {wallCount === 0
          ? CONTINUE_WARNING
          : `${wallCount} ${wallCount === 1 ? "section" : "sections"} selected`}
      </span>
      <Button
        size="lg"
        onClick={onContinue}
        disabled={isSaving}
        className="max-sm:ml-auto"
      >
        <span>
          Continue<span className="max-sm:hidden"> to painting</span>
        </span>
        {isSaving ? <SpinnerIcon /> : <ArrowRight className="size-5" />}
      </Button>
    </div>
  </div>
);
