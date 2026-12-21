import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'

export interface LeaveModalProps {
  onLeave: () => void
  onKeepEditing: () => void
  onSaveAndLeave: () => void
}

export const LeaveModal = ({ onLeave, onKeepEditing, onSaveAndLeave }: LeaveModalProps) => (
  <Modal titleId="leave-title" isAlert onClose={onKeepEditing}>
    <h2 id="leave-title" className="font-display text-h4">
      Leave without saving?
    </h2>
    <p className="text-body text-ink-soft">
      Your colour changes in this preview haven’t been saved. If you leave now, they’ll be lost.
    </p>
    <div className="mt-2 flex flex-col gap-2 sm:flex-row-reverse">
      <Button onClick={onSaveAndLeave}>Save and leave</Button>
      <Button variant="outline" onClick={onKeepEditing}>
        Keep editing
      </Button>
      <Button variant="ghost" onClick={onLeave}>
        Leave without saving
      </Button>
    </div>
  </Modal>
)
