import type { ComponentProps, ReactNode } from "react";

import { Check, CircleAlert } from "lucide-react";

export interface CheckboxProps extends Omit<ComponentProps<"input">, "type"> {
  children: ReactNode;
  error?: string;
}

export const Checkbox = ({ children, error, ...inputProps }: CheckboxProps) => (
  <div className="flex flex-col gap-1.5">
    <label
      className={`flex cursor-pointer items-start gap-3 ${error ? "motion-safe:animate-shake" : ""}`}
    >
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
        <Check className="invisible size-3.5 stroke-3" />
      </span>
      <span className="pt-0.5 text-body-sm text-ink-soft">{children}</span>
    </label>
    {error && (
      <span className="flex items-center gap-1.5 pl-9 text-[13px] leading-[18px] font-medium text-error">
        <CircleAlert className="size-4 flex-none stroke-2" />
        {error}
      </span>
    )}
  </div>
);
