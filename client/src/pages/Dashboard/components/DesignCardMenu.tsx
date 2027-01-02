import type { ReactNode } from "react";
import { Link } from "react-router";

import { Copy, Download, Palette, Pencil, Trash2 } from "lucide-react";

export interface DesignCardMenuProps {
  openPath: string;
  onClose: () => void;
  onRename: () => void;
  onDuplicate: () => void;
  onDownload: () => void;
  onDelete: () => void;
}

interface MenuButtonProps {
  onClick: () => void;
  danger?: boolean;
  children: ReactNode;
}

const ITEM_CLASSES =
  "flex h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-[15px] leading-5 font-medium hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none";

const MenuButton = ({ onClick, danger = false, children }: MenuButtonProps) => (
  <button
    type="button"
    role="menuitem"
    onClick={onClick}
    className={`${ITEM_CLASSES} ${danger ? "text-error" : "text-ink"}`}
  >
    {children}
  </button>
);

// Sits over the bottom-right of the card, outside the card's clipped edge.
export const DesignCardMenu = ({
  openPath,
  onClose,
  onRename,
  onDuplicate,
  onDownload,
  onDelete,
}: DesignCardMenuProps) => (
  <>
    <button
      type="button"
      aria-label="Close menu"
      tabIndex={-1}
      onClick={onClose}
      className="fixed inset-0 z-20 cursor-default"
    />
    <div
      role="menu"
      className="absolute right-2 bottom-14 z-30 flex w-48 flex-col gap-0.5 rounded-2xl bg-surface p-1.5 shadow-md ring-1 ring-line origin-bottom-right enter-pop"
    >
      <Link
        to={openPath}
        role="menuitem"
        className={`${ITEM_CLASSES} text-ink`}
      >
        <Palette className="size-[18px]" />
        Open
      </Link>
      <MenuButton onClick={onRename}>
        <Pencil className="size-[18px]" />
        Rename
      </MenuButton>
      <MenuButton onClick={onDuplicate}>
        <Copy className="size-[18px]" />
        Duplicate
      </MenuButton>
      <MenuButton onClick={onDownload}>
        <Download className="size-[18px]" />
        Download
      </MenuButton>
      <MenuButton onClick={onDelete} danger>
        <Trash2 className="size-[18px]" />
        Delete
      </MenuButton>
    </div>
  </>
);
