import { IconBase } from "@/components/ui/icons/IconBase";
import type { IconProps } from "@/types/icon.type";

export const AlertIcon = (props: IconProps) => (
  <IconBase
    path="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7.5v5 M12 16h.01"
    strokeWidth={2}
    {...props}
  />
);
