import type { ComponentProps } from "react";
import { Link } from "react-router";

import type { ButtonSize, ButtonVariant } from "@/types";
import { getButtonClassName } from "@/utils";

export interface ButtonLinkProps extends ComponentProps<typeof Link> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const ButtonLink = ({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonLinkProps) => (
  <Link
    className={`${getButtonClassName(variant, size, false)} ${className}`}
    {...props}
  />
);
