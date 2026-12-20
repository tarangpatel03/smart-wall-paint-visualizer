import type { ComponentProps, ReactNode } from "react";

import { AlertIcon } from "@/components/ui/icons/AlertIcon";
import { CheckIcon } from "@/components/ui/icons/CheckIcon";

export interface CheckboxProps extends Omit<ComponentProps<"input">, "type"> {
  children: ReactNode;
  error?: string;
}

export const Checkbox = ({ children, error, ...inputProps }: CheckboxProps) => (
  <div className="flex flex-col gap-1.5">
    <label className="flex cursor-pointer items-start gap-3">
      <input
        type="checkbox"
        aria-invalid={Boolean(error)}
        className="peer sr-only"
        {...inputProps}
      />
      <span
        className={`flex size-6 flex-none items-center justify-center rounded-[7px] bg-surface text-white peer-checked:bg-brand-600 peer-checked:shadow-none peer-focus-visible:shadow-ring peer-checked:[&>svg]:visible ${
          error
            ? "shadow-[inset_0_0_0_2px_var(--color-error)]"
            : "shadow-[inset_0_0_0_1.5px_var(--color-field)]"
        }`}
      >
        <CheckIcon className="invisible size-3.5" />
      </span>
      <span className="pt-0.5 text-body-sm text-ink-soft">{children}</span>
    </label>
    {error && (
      <span className="flex items-center gap-1.5 pl-9 text-[13px] leading-[18px] font-medium text-error">
        <AlertIcon className="size-4 flex-none" />
        {error}
      </span>
    )}
  </div>
);
