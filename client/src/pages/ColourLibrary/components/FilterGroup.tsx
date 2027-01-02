import type { ReactNode } from "react";

import { ChevronDown } from "lucide-react";

export interface FilterGroupProps {
  title: string;
  // Filters switched on in this group, shown so a closed group hides nothing.
  activeCount: number;
  isInitiallyOpen?: boolean;
  children: ReactNode;
}

export const FilterGroup = ({
  title,
  activeCount,
  isInitiallyOpen = false,
  children,
}: FilterGroupProps) => (
  <details open={isInitiallyOpen} className="group">
    <summary className="flex h-11 cursor-pointer list-none items-center gap-2 rounded-lg text-body-sm font-bold focus-visible:shadow-ring focus-visible:outline-none [&::-webkit-details-marker]:hidden">
      {title}
      {activeCount > 0 && (
        <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-linen px-2 text-ink-soft">
          {activeCount}
        </span>
      )}
      <ChevronDown className="ml-auto size-4 text-ink-muted group-open:rotate-180" />
    </summary>
    <div className="pt-1 pb-2">{children}</div>
  </details>
);
