import { Eye } from 'lucide-react'

import { Button } from '@/components/ui/Button'
import { ChipCard } from '@/components/ui/ChipCard'
import { ColourBlock } from '@/components/ui/ColourBlock'
import { RoomScene } from '@/components/ui/room/RoomScene'
import { ADMIN_USER_TINTS } from '@/constants/adminUser.constant'
import type { AdminDesign } from '@/types/adminDesign.type'
import { getDesignColours, getDesignOwner, getOwnerIndex } from '@/utils/adminDesign.util'
import { getInitials } from '@/utils/adminUser.util'
import { TAG_FAMILY_CLASSES } from '@/utils/tag.util'

export interface AdminDesignCardProps {
  design: AdminDesign
  onView: (id: number) => void
}

export const AdminDesignCard = ({ design, onView }: AdminDesignCardProps) => {
  const owner = getDesignOwner(design)
  const tint = ADMIN_USER_TINTS[getOwnerIndex(design) % ADMIN_USER_TINTS.length]
  const tintClasses = TAG_FAMILY_CLASSES[tint]

  return (
    <ChipCard family={tint} hole>
      <button
        type="button"
        aria-label={`View ${design.title} by ${owner.name}`}
        onClick={() => onView(design.id)}
        className="relative ml-2.5 block h-[148px] w-[calc(100%-10px)] cursor-pointer focus-visible:shadow-ring focus-visible:outline-none"
      >
        <RoomScene room={design.room} wallColour={design.wallColour} />
      </button>
      <div className="flex flex-col gap-2 py-3.5 pr-4 pb-4 pl-6">
        <span className="font-display text-xl leading-[26px]">{design.title}</span>
        <div className="flex items-center gap-2">
          <span
            className={`flex size-7 flex-none items-center justify-center rounded-[9px] font-display text-[11px] ${tintClasses.tile} ${tintClasses.edge}`}
          >
            {getInitials(owner.name)}
          </span>
          <span className="truncate text-body-sm font-semibold">{owner.name}</span>
        </div>
        <span className="text-body-sm text-ink-muted">{design.date}</span>
        <div className="mt-1.5 flex items-center justify-between">
          <div className="flex gap-1.5">
            {getDesignColours(design).map((colour) => (
              <ColourBlock key={colour.hex} hex={colour.hex} className="size-[22px] rounded-full" />
            ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            iconOnly
            aria-label={`View ${design.title}`}
            onClick={() => onView(design.id)}
          >
            <Eye />
          </Button>
        </div>
      </div>
    </ChipCard>
  )
}
