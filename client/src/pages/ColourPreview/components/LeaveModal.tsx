import { TriangleAlert } from "lucide-react";

import { Button, Modal } from "@/components/ui";

export interface LeaveModalProps {
  isReady: boolean;
  onLeave: () => void;
  onKeepEditing: () => void;
  onSaveAndLeave: () => void;
}

export const LeaveModal = ({
  isReady,
  onLeave,
  onKeepEditing,
  onSaveAndLeave,
}: LeaveModalProps) => (
  <Modal titleId="leave-title" isAlert onClose={onKeepEditing}>
    <span className="flex size-[52px] items-center justify-center rounded-[14px] bg-warning-tint text-warning shadow-[inset_5px_0_0_var(--color-warning)]">
      <TriangleAlert className="size-6" />
    </span>
    <h2 id="leave-title" className="font-display text-[26px] leading-8">
      Leave without saving?
    </h2>
    <p className="text-body text-ink-soft">
      Your colour changes in this preview haven’t been saved. If you leave now,
      they’ll be lost.
    </p>
    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      <Button
        onClick={onSaveAndLeave}
        disabled={!isReady}
        className="sm:col-span-2"
      >
        Save and leave
      </Button>
      <Button variant="outline" onClick={onKeepEditing}>
        Keep editing
      </Button>
      <Button variant="ghost" onClick={onLeave}>
        Leave without saving
      </Button>
    </div>
  </Modal>
);
