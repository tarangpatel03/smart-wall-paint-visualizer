import { Button } from "@/components/ui";
import { MIN_POLYGON_POINTS } from "@/constants";

export interface DraftBarProps {
  pointCount: number;
  onCancel: () => void;
  onClose: () => void;
}

// Shown while a polygon is being drawn.
export const DraftBar = ({ pointCount, onCancel, onClose }: DraftBarProps) => (
  <div className="flex items-center gap-3 rounded-xl bg-surface px-3 py-2 shadow-[inset_0_0_0_1.5px_var(--color-line)]">
    <span className="mr-auto pl-1 text-body-sm font-bold text-ink">
      {pointCount} {pointCount === 1 ? "point" : "points"}
    </span>
    <Button variant="ghost" size="sm" onClick={onCancel}>
      Cancel
    </Button>
    <Button
      size="sm"
      disabled={pointCount < MIN_POLYGON_POINTS}
      onClick={onClose}
    >
      Close shape
    </Button>
  </div>
);
