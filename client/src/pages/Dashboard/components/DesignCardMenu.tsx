import type { ReactNode } from 'react'
import { Link } from 'react-router'

import { CopyIcon } from '@/components/ui/icons/CopyIcon'
import { DownloadIcon } from '@/components/ui/icons/DownloadIcon'
import { EditIcon } from '@/components/ui/icons/EditIcon'
import { PaletteIcon } from '@/components/ui/icons/PaletteIcon'
import { TrashIcon } from '@/components/ui/icons/TrashIcon'
import { ROUTE_PATHS } from '@/constants/navigation.constant'

export interface DesignCardMenuProps {
  onClose: () => void
  onRename: () => void
  onDuplicate: () => void
  onDownload: () => void
  onDelete: () => void
}

interface MenuButtonProps {
  onClick: () => void
  danger?: boolean
  children: ReactNode
}

const ITEM_CLASSES =
  'flex h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-[15px] leading-5 font-medium hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none'

const MenuButton = ({ onClick, danger = false, children }: MenuButtonProps) => (
  <button type="button" role="menuitem" onClick={onClick} className={`${ITEM_CLASSES} ${danger ? 'text-error' : 'text-ink'}`}>
    {children}
  </button>
)

// Sits over the bottom-right of the card, outside the card's clipped edge.
export const DesignCardMenu = ({ onClose, onRename, onDuplicate, onDownload, onDelete }: DesignCardMenuProps) => (
  <>
    <button type="button" aria-label="Close menu" tabIndex={-1} onClick={onClose} className="fixed inset-0 z-20 cursor-default" />
    <div
      role="menu"
      className="absolute right-2 bottom-14 z-30 flex w-48 flex-col gap-0.5 rounded-2xl bg-surface p-1.5 shadow-md ring-1 ring-line"
    >
      <Link to={ROUTE_PATHS.colourPreview} role="menuitem" className={`${ITEM_CLASSES} text-ink`}>
        <PaletteIcon className="size-[18px]" />
        Open
      </Link>
      <MenuButton onClick={onRename}>
        <EditIcon className="size-[18px]" />
        Rename
      </MenuButton>
      <MenuButton onClick={onDuplicate}>
        <CopyIcon className="size-[18px]" />
        Duplicate
      </MenuButton>
      <MenuButton onClick={onDownload}>
        <DownloadIcon className="size-[18px]" />
        Download
      </MenuButton>
      <MenuButton onClick={onDelete} danger>
        <TrashIcon className="size-[18px]" />
        Delete
      </MenuButton>
    </div>
  </>
)
