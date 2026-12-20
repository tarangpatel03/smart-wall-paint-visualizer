import { useState } from 'react'

import { DropdownPanel } from '@/components/ui/DropdownPanel'
import { CheckIcon } from '@/components/ui/icons/CheckIcon'
import { ChevronDownIcon } from '@/components/ui/icons/ChevronDownIcon'
import { HeartIcon } from '@/components/ui/icons/HeartIcon'
import { SearchIcon } from '@/components/ui/icons/SearchIcon'
import { SORT_OPTIONS } from '@/constants/dashboard.constant'
import type { DesignSort } from '@/types/dashboard.type'

export interface DesignToolbarProps {
  query: string
  sort: DesignSort
  favouritesOnly: boolean
  disabled: boolean
  onQueryChange: (query: string) => void
  onSortChange: (sort: DesignSort) => void
  onToggleFavourites: () => void
}

const CONTROL_CLASSES =
  'flex h-12 items-center rounded-xl bg-surface shadow-[inset_0_0_0_1.5px_var(--color-field)] focus-within:shadow-[inset_0_0_0_2px_var(--color-brand-600),0_0_0_3px_rgb(95_120_203/0.35)]'

export const DesignToolbar = ({
  query,
  sort,
  favouritesOnly,
  disabled,
  onQueryChange,
  onSortChange,
  onToggleFavourites,
}: DesignToolbarProps) => {
  const [isSortOpen, setIsSortOpen] = useState(false)
  const sortLabel = SORT_OPTIONS.find((option) => option.value === sort)?.label

  return (
    <div className={`flex flex-wrap items-center gap-3 ${disabled ? 'pointer-events-none opacity-60' : ''}`}>
      <label className={`${CONTROL_CLASSES} min-w-0 flex-1 gap-2.5 px-3.5 sm:max-w-[420px]`}>
        <SearchIcon className="size-5 flex-none text-ink-muted" />
        <input
          type="search"
          value={query}
          placeholder="Search designs"
          aria-label="Search designs"
          onChange={(event) => onQueryChange(event.target.value)}
          className="h-full min-w-0 flex-1 bg-transparent text-body font-medium outline-none placeholder:font-normal placeholder:text-ink-muted"
        />
      </label>
      <div className="relative flex-none">
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={isSortOpen}
          onClick={() => setIsSortOpen((current) => !current)}
          className={`${CONTROL_CLASSES} w-[190px] cursor-pointer gap-1 px-3.5 focus-visible:shadow-ring focus-visible:outline-none`}
        >
          <span className="text-body-sm font-bold text-ink">Sort</span>
          <span className="text-[15px] font-normal">{sortLabel}</span>
          <ChevronDownIcon className="ml-auto size-4 text-ink-muted" />
        </button>
        {isSortOpen && (
          <DropdownPanel onClose={() => setIsSortOpen(false)} widthClassName="w-[190px]">
            {SORT_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                role="menuitemradio"
                aria-checked={option.value === sort}
                onClick={() => {
                  onSortChange(option.value)
                  setIsSortOpen(false)
                }}
                className={`flex h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-[15px] hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none ${
                  option.value === sort ? 'bg-brand-50 font-bold text-brand-800' : 'font-medium'
                }`}
              >
                {option.label}
                {option.value === sort && <CheckIcon className="ml-auto size-4" />}
              </button>
            ))}
          </DropdownPanel>
        )}
      </div>
      <button
        type="button"
        aria-pressed={favouritesOnly}
        onClick={onToggleFavourites}
        className={`flex h-12 flex-none cursor-pointer items-center gap-2 rounded-xl px-4 text-[15px] font-bold focus-visible:shadow-ring focus-visible:outline-none ${
          favouritesOnly
            ? 'bg-rose text-rose-ink shadow-[inset_4px_0_0_var(--color-rose-strip)]'
            : 'bg-surface text-ink shadow-[inset_0_0_0_1.5px_var(--color-field)] hover:bg-linen'
        }`}
      >
        <HeartIcon filled={favouritesOnly} className="size-5" />
        Favourites
      </button>
    </div>
  )
}
