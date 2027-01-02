import { Trash2 } from "lucide-react";

import { Button } from "./Button";
import { Modal } from "./Modal";

export interface ConfirmModalProps {
  titleId: string;
  title: string;
  description: string;
  cancelLabel: string;
  confirmLabel: string;
  onConfirm: () => void;
  onClose: () => void;
}

// Red alert dialog for removing something.
export const ConfirmModal = ({
  titleId,
  title,
  description,
  cancelLabel,
  confirmLabel,
  onConfirm,
  onClose,
}: ConfirmModalProps) => (
  <Modal titleId={titleId} isAlert onClose={onClose}>
    <span className="flex size-[52px] items-center justify-center rounded-[14px] bg-error-tint text-error shadow-[inset_5px_0_0_var(--color-error)]">
      <Trash2 className="size-6" />
    </span>
    <h2 id={titleId} className="font-display text-[26px] leading-8">
      {title}
    </h2>
    <p className="text-body text-ink-soft">{description}</p>
    <div className="mt-2.5 flex flex-wrap justify-end gap-2.5">
      <Button variant="outline" onClick={onClose}>
        {cancelLabel}
      </Button>
      <Button
        onClick={onConfirm}
        className="bg-error text-white shadow-none hover:bg-error/90 not-disabled:active:bg-error!"
      >
        {confirmLabel}
      </Button>
    </div>
  </Modal>
);
