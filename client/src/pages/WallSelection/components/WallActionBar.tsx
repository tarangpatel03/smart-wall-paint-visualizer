import { ArrowLeft, ArrowRight } from "lucide-react";

import { Alert, Button, ButtonLink } from "@/components/ui";
import { SpinnerIcon } from "@/components/ui/icons";
import { CONTINUE_WARNING, ROUTE_PATHS } from "@/constants";

export interface WallActionBarProps {
  wallCount: number;
  // False without a visible section.
  canContinue: boolean;
  isSaving: boolean;
  hasSaveError: boolean;
  onContinue: () => void;
}

export const WallActionBar = ({
  wallCount,
  canContinue,
  isSaving,
  hasSaveError,
  onContinue,
}: WallActionBarProps) => (
  <div className="flex flex-col gap-3">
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
      {/* The reason for a disabled button shows on mobile too. */}
      <span
        className={`ml-auto text-body-sm text-ink-soft ${canContinue ? "max-sm:hidden" : ""}`}
      >
        {canContinue
          ? `${wallCount} ${wallCount === 1 ? "section" : "sections"} selected`
          : CONTINUE_WARNING}
      </span>
      <Button
        size="lg"
        onClick={onContinue}
        disabled={isSaving || !canContinue}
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
