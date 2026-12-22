const ROUNDED_CLASSES = {
  none: "rounded-none",
  sm: "rounded-md",
  lg: "rounded-2xl",
  xl: "rounded-[22px]",
  full: "rounded-full",
};

export interface SkeletonProps {
  // Size and length, e.g. 'h-16', 'h-5 w-[70%]', 'size-[22px]'.
  className?: string;
  rounded?: keyof typeof ROUNDED_CLASSES;
}

// One pulsing placeholder box. Combine several to build any loading layout.
export const Skeleton = ({ className = "", rounded = "sm" }: SkeletonProps) => (
  <div
    className={`animate-pulse bg-linen ${ROUNDED_CLASSES[rounded]} ${className}`}
  />
);
