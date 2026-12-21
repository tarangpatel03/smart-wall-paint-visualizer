import { useState } from 'react'
import type { MouseEvent } from 'react'

import type { AdminChartData } from '@/types/admin.type'
import { buildLineChartPaths, CHART_VIEW_SIZE } from '@/utils/admin.util'

export interface LineChartProps {
  data: AdminChartData
  label: string
}

export const LineChart = ({ data, label }: LineChartProps) => {
  const { line, area, points } = buildLineChartPaths(data.values, data.max)
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)
  const activeIndex = hoverIndex ?? points.length - 1
  const activePoint = points[activeIndex]

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const ratio = (event.clientX - bounds.left) / bounds.width
    setHoverIndex(Math.min(points.length - 1, Math.max(0, Math.round(ratio * (points.length - 1)))))
  }

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setHoverIndex(null)}
      className="absolute inset-0"
    >
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${CHART_VIEW_SIZE} ${CHART_VIEW_SIZE}`}
        preserveAspectRatio="none"
        className="absolute inset-0 size-full overflow-visible"
      >
        <path d={area} className="fill-brand-100" />
        <path
          d={line}
          fill="none"
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
          className="stroke-brand-600 stroke-[2.5]"
        />
      </svg>
      <span
        aria-hidden="true"
        style={{ left: `${activePoint.x}%`, top: `${activePoint.y}%` }}
        className="pointer-events-none absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600 ring-2 ring-surface"
      />
      {hoverIndex !== null && (
        <span
          role="status"
          style={{ left: `${activePoint.x}%`, top: `${activePoint.y}%` }}
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+12px)] rounded-lg bg-ink px-2.5 py-1 text-caption font-semibold whitespace-nowrap text-white shadow-md"
        >
          {data.labels[hoverIndex]}: {data.values[hoverIndex]}
        </span>
      )}
    </div>
  )
}
