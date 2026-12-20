import { IconBase } from "@/components/ui/icons/IconBase";
import type { IconProps } from "@/types/icon.type";

export const SpinnerIcon = ({ className = "size-5" }: IconProps) => (
  <IconBase
    path="M12 3a9 9 0 0 1 9 9"
    strokeWidth={2.5}
    className={`${className} animate-spin motion-reduce:animate-none`}
  />
);
