import type { ReactNode } from "react";

import { Check, CircleAlert } from "lucide-react";

export type AlertVariant = "error" | "success";

export interface AlertProps {
  variant: AlertVariant;
  title: string;
  children?: ReactNode;
  className?: string;
}

const VARIANT_CLASSES: Record<AlertVariant, string> = {
  error: "bg-error-tint text-error before:bg-error",
  success: "bg-success-tint text-success before:bg-success",
};

export const Alert = ({
  variant,
  title,
  children,
  className = "",
}: AlertProps) => (
  <div
    role={variant === "error" ? "alert" : "status"}
    className={`relative flex items-start gap-3 overflow-hidden rounded-2xl py-3.5 pr-4 pl-[26px] before:absolute before:inset-y-0 before:left-0 before:w-2.5 ${VARIANT_CLASSES[variant]} ${className}`}
  >
    <span className="mt-px flex-none">
      {variant === "error" ? (
        <CircleAlert className="stroke-2" />
      ) : (
        <Check className="size-5 stroke-3" />
      )}
    </span>
    <div className="flex flex-1 flex-col gap-0.5 text-left">
      <b className="text-[15px] leading-5 font-bold text-ink">{title}</b>
      {children && (
        <span className="text-body-sm text-ink-soft">{children}</span>
      )}
    </div>
  </div>
);
