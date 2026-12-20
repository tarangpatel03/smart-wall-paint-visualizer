import { Link } from 'react-router'

import { ColourBlock } from '@/components/ui/ColourBlock'
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon'
import { MOCK_FAVOURITE_COLOURS } from '@/constants/dashboard.constant'
import { ROUTE_PATHS } from '@/constants/navigation.constant'

export const FavouriteColours = () => (
  <section className="flex flex-col gap-5">
    <div className="flex items-baseline justify-between gap-4">
      <h2 className="text-h4">Favourite colours</h2>
      <Link
        to={ROUTE_PATHS.colourLibrary}
        className="flex h-11 items-center gap-1.5 text-body-sm font-bold whitespace-nowrap text-brand-700 hover:underline focus-visible:shadow-ring focus-visible:outline-none"
      >
        Open Colour Library
        <ArrowRightIcon className="size-4" />
      </Link>
    </div>
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {MOCK_FAVOURITE_COLOURS.map((colour) => (
        <Link
          key={colour.code}
          to={ROUTE_PATHS.colourLibrary}
          aria-label={`${colour.name}, ${colour.code}`}
          className="flex flex-col overflow-hidden rounded-2xl bg-surface shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:shadow-ring focus-visible:outline-none"
        >
          <ColourBlock hex={colour.hex} className="h-[84px] w-full rounded-none" />
          <span className="flex flex-col gap-px px-3 pt-2 pb-2.5">
            <span className="font-display text-body-sm leading-[18px]">{colour.name}</span>
            <span className="font-mono text-[11px] leading-[14px] text-ink-muted">{colour.code}</span>
          </span>
        </Link>
      ))}
    </div>
  </section>
)
