import type { ReactNode } from "react";

export interface DropdownPanelProps {
  onClose: () => void;
  children: ReactNode;
  widthClassName?: string;
}

// Menu panel that sits under its relatively positioned parent, with a click-away backdrop.
export const DropdownPanel = ({
  onClose,
  children,
  widthClassName = "w-60",
}: DropdownPanelProps) => (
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
      className={`absolute top-14 right-0 z-30 flex flex-col gap-0.5 rounded-2xl bg-surface p-1.5 shadow-md ring-1 ring-line origin-top-right enter-pop ${widthClassName}`}
    >
      {children}
    </div>
  </>
);
