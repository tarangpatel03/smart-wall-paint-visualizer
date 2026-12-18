import { useState } from 'react'

import { SAMPLE_COLOURS } from '@/constants/landing.constant'
import type { ColourFilter } from '@/types/landing.type'

export const useColourFilter = () => {
  const [filter, setFilter] = useState<ColourFilter>('All')

  const colours = SAMPLE_COLOURS.filter((colour) => filter === 'All' || colour.group === filter)

  return { filter, colours, setFilter }
}
