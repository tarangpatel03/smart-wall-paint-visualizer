import { Fragment } from "react";
import type { ReactNode } from "react";

export interface SkeletonGroupProps {
  label: string;
  // Layout of the group, e.g. a list or a grid.
  className?: string;
  // Repeats the children, for rows or cards.
  count?: number;
  children: ReactNode;
}

// Announces one loading region to screen readers and lays out its skeletons.
export const SkeletonGroup = ({
  label,
  className = "",
  count = 1,
  children,
}: SkeletonGroupProps) => (
  <div role="status" aria-label={label} className={className}>
    {Array.from({ length: count }, (_, index) => (
      <Fragment key={index}>{children}</Fragment>
    ))}
  </div>
);
