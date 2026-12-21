import { ArrowLeft, Download, Save } from 'lucide-react'

import { Button } from '@/components/ui/Button'
import type { PaintStatus } from '@/types/paint.type'
import { getPaintStatusText } from '@/utils/paint.util'

export interface PaintActionBarProps {
  status: PaintStatus
  hasChanges: boolean
  onBack: () => void
  onDownload: () => void
  onSave: () => void
}

export const PaintActionBar = ({ status, hasChanges, onBack, onDownload, onSave }: PaintActionBarProps) => {
  const isBusy = status === 'saving'

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="outline" onClick={onBack}>
        <ArrowLeft className="size-5" />
        Back
      </Button>
      <span aria-live="polite" className="ml-auto hidden text-body-sm text-ink-soft sm:inline">
        {getPaintStatusText(hasChanges, status)}
      </span>
      <Button variant="secondary" size="lg" disabled={isBusy} onClick={onDownload} className="max-sm:ml-auto">
        <Download className="size-5" />
        Download image
      </Button>
      <Button size="lg" disabled={isBusy} onClick={onSave}>
        <Save className="size-5" />
        {isBusy ? 'Saving…' : 'Save'}
      </Button>
    </div>
  )
}
