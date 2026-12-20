import { ArrowLeft, ArrowRight } from 'lucide-react'

import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { CONTINUE_WARNING } from '@/constants/wall.constant'
import { ROUTE_PATHS } from '@/constants/navigation.constant'

export interface WallActionBarProps {
  wallCount: number
  showWarning: boolean
  onContinue: () => void
}

export const WallActionBar = ({ wallCount, showWarning, onContinue }: WallActionBarProps) => (
  <div className="flex flex-col gap-3">
    {showWarning && <Alert variant="error" title={CONTINUE_WARNING} />}
    <div className="flex items-center gap-3">
      <ButtonLink to={ROUTE_PATHS.upload} variant="outline">
        <ArrowLeft className="size-5" />
        Back
      </ButtonLink>
      <span className="ml-auto hidden text-body-sm text-ink-soft sm:inline">
        {wallCount === 0 ? CONTINUE_WARNING : `${wallCount} ${wallCount === 1 ? 'wall' : 'walls'} selected`}
      </span>
      <Button size="lg" onClick={onContinue} className="max-sm:ml-auto">
        Continue to painting
        <ArrowRight className="size-5" />
      </Button>
    </div>
  </div>
)
