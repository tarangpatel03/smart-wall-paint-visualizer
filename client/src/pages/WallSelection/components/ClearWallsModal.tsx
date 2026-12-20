import { Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'

export interface ClearWallsModalProps {
  wallCount: number
  onConfirm: () => void
  onClose: () => void
}

export const ClearWallsModal = ({ wallCount, onConfirm, onClose }: ClearWallsModalProps) => (
  <Modal titleId="clear-walls-title" isAlert onClose={onClose}>
    <span className="flex size-[52px] items-center justify-center rounded-[14px] bg-error-tint text-error shadow-[inset_5px_0_0_var(--color-error)]">
      <Trash2 className="size-6" />
    </span>
    <h2 id="clear-walls-title" className="font-display text-[26px] leading-8">
      Clear all walls?
    </h2>
    <p className="text-body text-ink-soft">
      {wallCount === 1 ? 'The wall' : `All ${wallCount} walls`} and {wallCount === 1 ? 'its' : 'their'} points will be
      removed. You can undo this straight after.
    </p>
    <div className="mt-2.5 flex justify-end gap-2.5">
      <Button variant="outline" onClick={onClose}>
        Keep walls
      </Button>
      <Button onClick={onConfirm} className="bg-error text-white shadow-none hover:bg-error/90">
        Clear all
      </Button>
    </div>
  </Modal>
)
