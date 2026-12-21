import { Info } from 'lucide-react'

import { LIGHTING_NOTE } from '@/constants/paint.constant'

export const LightingNote = () => (
  <p className="flex items-start gap-2.5 rounded-xl bg-info-tint px-4 py-3 text-body-sm text-ink-soft">
    <Info className="mt-0.5 size-4 flex-none text-info" />
    {LIGHTING_NOTE}
  </p>
)
