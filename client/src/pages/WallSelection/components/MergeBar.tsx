import { Button } from "@/components/ui";

export interface MergeBarProps {
  wallName: string;
  onCancel: () => void;
}

// Shown while waiting for the area to merge in.
export const MergeBar = ({ wallName, onCancel }: MergeBarProps) => (
  <div
    role="status"
    className="flex items-center gap-3 rounded-xl bg-brand-50 px-3 py-2 shadow-[inset_0_0_0_1.5px_var(--color-brand-600)]"
  >
    <span className="mr-auto pl-1 text-body-sm font-bold text-ink">
      Tap an area in the photo or the list to add to {wallName}
    </span>
    <Button variant="ghost" size="sm" onClick={onCancel}>
      Cancel
    </Button>
  </div>
);
