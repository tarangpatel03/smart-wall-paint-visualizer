import { ExternalLink, X } from 'lucide-react'

import { Button } from '@/components/ui/Button'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ColourBlock } from '@/components/ui/ColourBlock'
import { Modal } from '@/components/ui/Modal'
import { RoomScene } from '@/components/ui/room/RoomScene'
import { ADMIN_USER_TINTS } from '@/constants/adminUser.constant'
import { ROUTE_PATHS } from '@/constants/navigation.constant'
import type { AdminDesign } from '@/types/adminDesign.type'
import { getDesignColoursUsed, getDesignOwner, getOwnerIndex } from '@/utils/adminDesign.util'
import { getInitials } from '@/utils/adminUser.util'
import { TAG_FAMILY_CLASSES } from '@/utils/tag.util'

export interface DesignViewModalProps {
  design: AdminDesign
  onClose: () => void
}

const sectionLabelClassName = 'text-caption font-bold tracking-[0.06em] text-ink-muted uppercase'

export const DesignViewModal = ({ design, onClose }: DesignViewModalProps) => {
  const owner = getDesignOwner(design)
  const tint = TAG_FAMILY_CLASSES[ADMIN_USER_TINTS[getOwnerIndex(design) % ADMIN_USER_TINTS.length]]

  return (
    <Modal titleId="design-view-title" onClose={onClose} widthClassName="max-w-[720px]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 id="design-view-title" className="font-display text-[28px] leading-[34px]">
            {design.title}
          </h2>
          <span className="text-body-sm text-ink-soft">Saved {design.date}</span>
        </div>
        <Button variant="ghost" iconOnly aria-label="Close" onClick={onClose}>
          <X />
        </Button>
      </div>

      <div className="relative h-[300px] overflow-hidden rounded-2xl ring-1 ring-line">
        <RoomScene room={design.room} wallColour={design.wallColour} />
      </div>
      <p className="text-body-sm text-ink-soft">Colours on screen are a guide only. Test a sample in your room first.</p>

      <div className="flex flex-wrap items-start gap-x-8 gap-y-4">
        <div className="flex flex-col gap-1.5">
          <span className={sectionLabelClassName}>Owner</span>
          <div className="flex items-center gap-2.5">
            <span
              className={`flex size-10 flex-none items-center justify-center rounded-xl font-display text-body ${tint.tile} ${tint.edgeWide}`}
            >
              {getInitials(owner.name)}
            </span>
            <div className="flex flex-col">
              <b className="font-bold">{owner.name}</b>
              <span className="text-caption text-ink-muted">{owner.email}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className={sectionLabelClassName}>Colours used</span>
          <div className="flex flex-wrap gap-3">
            {getDesignColoursUsed(design).map((colour) => (
              <div key={colour.hex} className="flex items-center gap-2">
                <ColourBlock hex={colour.hex} label={colour.name} className="size-7 rounded-full" />
                <div className="flex flex-col">
                  <b className="text-body-sm font-bold">{colour.name}</b>
                  <span className="font-mono text-caption text-ink-muted">{colour.code}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-end gap-2.5">
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
        <ButtonLink to={ROUTE_PATHS.colourPreview}>
          <ExternalLink /> Open design
        </ButtonLink>
      </div>
    </Modal>
  )
}
