import type { IconProps } from "@/types";

export interface IconBaseProps extends IconProps {
  path: string;
  strokeWidth?: number;
}

export const IconBase = ({
  path,
  strokeWidth = 1.75,
  className = "size-5",
}: IconBaseProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d={path} />
  </svg>
);
