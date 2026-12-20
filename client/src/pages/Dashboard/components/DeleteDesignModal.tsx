import { Button } from '@/components/ui/Button'
import { TrashIcon } from '@/components/ui/icons/TrashIcon'
import { Modal } from '@/components/ui/Modal'

export interface DeleteDesignModalProps {
  title: string
  onConfirm: () => void
  onClose: () => void
}

export const DeleteDesignModal = ({ title, onConfirm, onClose }: DeleteDesignModalProps) => (
  <Modal titleId="delete-design-title" isAlert onClose={onClose}>
    <span className="flex size-[52px] items-center justify-center rounded-[14px] bg-error-tint text-error shadow-[inset_5px_0_0_var(--color-error)]">
      <TrashIcon className="size-6" />
    </span>
    <h2 id="delete-design-title" className="font-display text-[26px] leading-8">
      Delete “{title}”?
    </h2>
    <p className="text-body text-ink-soft">
      This design and its colour choices will be removed. You can undo it for a few seconds after.
    </p>
    <div className="mt-2.5 flex justify-end gap-2.5">
      <Button variant="outline" onClick={onClose}>
        Keep it
      </Button>
      <Button onClick={onConfirm} className="bg-error text-white shadow-none hover:bg-error/90">
        Delete design
      </Button>
    </div>
  </Modal>
)
