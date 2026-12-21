import { Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'

export interface DeleteColourModalProps {
  name: string
  onConfirm: () => void
  onClose: () => void
}

export const DeleteColourModal = ({ name, onConfirm, onClose }: DeleteColourModalProps) => (
  <Modal titleId="delete-colour-title" isAlert onClose={onClose}>
    <span className="flex size-[52px] items-center justify-center rounded-[14px] bg-error-tint text-error shadow-[inset_5px_0_0_var(--color-error)]">
      <Trash2 className="size-6" />
    </span>
    <h2 id="delete-colour-title" className="font-display text-[26px] leading-8">
      Remove “{name}”?
    </h2>
    <p className="text-body text-ink-soft">
      It will disappear from the colour library. Saved designs that already use it keep their look.
    </p>
    <div className="mt-2.5 flex flex-wrap justify-end gap-2.5">
      <Button variant="outline" onClick={onClose}>
        Keep colour
      </Button>
      <Button onClick={onConfirm} className="bg-error text-white shadow-none hover:bg-error/90">
        Remove colour
      </Button>
    </div>
  </Modal>
)
