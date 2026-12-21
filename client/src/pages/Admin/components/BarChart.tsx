import type { AdminChartData } from '@/types/admin.type'
import { getBarHeightPercent } from '@/utils/admin.util'

export interface BarChartProps {
  data: AdminChartData
  label: string
}

export const BarChart = ({ data, label }: BarChartProps) => (
  <div role="img" aria-label={label} className="absolute inset-0 flex items-end gap-2">
    {data.values.map((value, index) => (
      <div
        key={data.labels[index]}
        style={{ height: `${getBarHeightPercent(value, data.max)}%` }}
        className="group relative flex-1"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 rounded-lg bg-ink px-2.5 py-1 text-caption font-semibold whitespace-nowrap text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100"
        >
          {data.labels[index]}: {value}
        </span>
        <span
          className={`block size-full rounded-t-md ${index === data.values.length - 1 ? 'bg-brand-800' : 'bg-brand-300 group-hover:bg-brand-500'}`}
        />
      </div>
    ))}
  </div>
)
