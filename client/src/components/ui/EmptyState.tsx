import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import type { TagFamily } from "@/types";
import { TAG_FAMILY_CLASSES } from "@/utils";

export interface EmptyStateProps {
  icon: LucideIcon;
  family: TagFamily;
  title: string;
  description: string;
  // The action button, if there is one.
  children?: ReactNode;
}

export const EmptyState = ({
  icon: Icon,
  family,
  title,
  description,
  children,
}: EmptyStateProps) => (
  <div className="flex flex-col items-center gap-3 rounded-[26px_26px_26px_8px] bg-surface px-8 py-12 text-center shadow-sm">
    <span
      className={`flex size-16 items-center justify-center rounded-[18px] ${TAG_FAMILY_CLASSES[family].tile} ${TAG_FAMILY_CLASSES[family].edgeWide}`}
    >
      <Icon className="size-7" />
    </span>
    <h2 className="font-display text-[26px] leading-8">{title}</h2>
    <p className="max-w-[380px] text-body text-ink-soft">{description}</p>
    {children}
  </div>
);
