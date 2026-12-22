import type { ReactNode } from "react";

import { Skeleton } from "./Skeleton";

export interface SkeletonCardProps {
  // Height of the picture, e.g. 'h-[148px]'.
  imageClassName: string;
  // Width of each text line; the first is the title.
  lines: string[];
  // Coloured left edge, as on design cards.
  hasStrip?: boolean;
  children?: ReactNode;
}

export const SkeletonCard = ({
  imageClassName,
  lines,
  hasStrip = false,
  children,
}: SkeletonCardProps) => (
  <div
    className={`relative overflow-hidden rounded-2xl bg-surface shadow-sm ${
      hasStrip
        ? "before:absolute before:inset-y-0 before:left-0 before:w-2.5 before:bg-line"
        : ""
    }`}
  >
    <Skeleton
      rounded="none"
      className={`${hasStrip ? "ml-2.5" : ""} ${imageClassName}`}
    />
    <div
      className={`flex flex-col ${hasStrip ? "gap-2.5 pt-3.5 pr-4 pb-4 pl-6" : "gap-2 px-3.5 pt-3 pb-3.5"}`}
    >
      {lines.map((width, index) => (
        <Skeleton
          key={index}
          className={`${index === 0 ? "h-5" : "h-3.5"} ${width}`}
        />
      ))}
      {children}
    </div>
  </div>
);
