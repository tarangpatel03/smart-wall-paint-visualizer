import { Link } from 'react-router'

import { Button } from '@/components/ui/Button'
import { ChipCard } from '@/components/ui/ChipCard'
import { ColourBlock } from '@/components/ui/ColourBlock'
import { HeartIcon } from '@/components/ui/icons/HeartIcon'
import { MoreIcon } from '@/components/ui/icons/MoreIcon'
import { RoomScene } from '@/components/ui/room/RoomScene'
import { ROUTE_PATHS } from '@/constants/navigation.constant'
import { DesignCardMenu } from '@/pages/Dashboard/components/DesignCardMenu'
import type { DesignItem } from '@/types/dashboard.type'

export interface DesignCardProps {
  design: DesignItem
  isMenuOpen: boolean
  onToggleFavourite: () => void
  onToggleMenu: () => void
  onCloseMenu: () => void
  onRename: () => void
  onDuplicate: () => void
  onDownload: () => void
  onDelete: () => void
}

export const DesignCard = ({
  design,
  isMenuOpen,
  onToggleFavourite,
  onToggleMenu,
  onCloseMenu,
  onRename,
  onDuplicate,
  onDownload,
  onDelete,
}: DesignCardProps) => (
  <div className="relative">
    <ChipCard family={design.family} hole>
      <Link
        to={ROUTE_PATHS.colourPreview}
        aria-label={`Open ${design.title}`}
        className="relative ml-2.5 block h-[148px] focus-visible:shadow-ring focus-visible:outline-none"
      >
        <RoomScene room={design.room} wallColour={design.wallColour} />
      </Link>
      <button
        type="button"
        aria-pressed={design.isFavourite}
        aria-label={`${design.isFavourite ? 'Remove from favourites' : 'Add to favourites'}: ${design.title}`}
        onClick={onToggleFavourite}
        className={`absolute top-2.5 right-9 z-[4] flex size-8 cursor-pointer items-center justify-center rounded-full bg-surface shadow-sm focus-visible:shadow-ring focus-visible:outline-none ${
          design.isFavourite ? 'text-clay-600' : 'text-ink-soft hover:text-clay-600'
        }`}
      >
        <HeartIcon filled={design.isFavourite} className="size-[18px]" />
      </button>
      <div className="flex flex-col gap-1 py-3.5 pr-4 pb-4 pl-6">
        <Link
          to={ROUTE_PATHS.colourPreview}
          className="font-display text-xl leading-[26px] focus-visible:shadow-ring focus-visible:outline-none"
        >
          {design.title}
        </Link>
        <span className="text-body-sm text-ink-muted">{design.savedLabel}</span>
        <div className="mt-1.5 flex items-center justify-between">
          <div className="flex gap-1.5">
            {design.colours.map((hex) => (
              <ColourBlock key={hex} hex={hex} className="size-[22px] rounded-full" />
            ))}
          </div>
          <Button
            variant="ghost"
            size="sm"
            iconOnly
            aria-haspopup="menu"
            aria-expanded={isMenuOpen}
            aria-label={`More options for ${design.title}`}
            onClick={onToggleMenu}
          >
            <MoreIcon />
          </Button>
        </div>
      </div>
    </ChipCard>
    {isMenuOpen && (
      <DesignCardMenu
        onClose={onCloseMenu}
        onRename={onRename}
        onDuplicate={onDuplicate}
        onDownload={onDownload}
        onDelete={onDelete}
      />
    )}
  </div>
)
