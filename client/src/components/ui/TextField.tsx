import type { ComponentProps, ReactNode } from "react";

import { CircleAlert } from "lucide-react";

export interface TextFieldProps extends Omit<ComponentProps<"input">, "id"> {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  // Red outline without a message.
  isInvalid?: boolean;
  endAdornment?: ReactNode;
  children?: ReactNode;
}

const BOX_BASE =
  "relative flex h-12 items-center gap-2.5 overflow-hidden rounded-xl bg-surface pr-3.5 pl-[22px] text-body font-medium before:absolute before:inset-y-0 before:left-0 before:w-2 ";

const BOX_DEFAULT =
  "shadow-[inset_0_0_0_1.5px_var(--color-field)] before:bg-line hover:shadow-[inset_0_0_0_1.5px_var(--color-ink-soft)] focus-within:shadow-[inset_0_0_0_2px_var(--color-brand-600),0_0_0_3px_rgb(95_120_203/0.35)] focus-within:before:bg-brand-600";

const BOX_INVALID =
  "shadow-[inset_0_0_0_2px_var(--color-error)] before:bg-error motion-safe:animate-shake";

export const TextField = ({
  id,
  label,
  hint,
  error,
  isInvalid = false,
  endAdornment,
  children,
  className = "",
  ...inputProps
}: TextFieldProps) => {
  const hasError = Boolean(error) || isInvalid;
  const message = error ?? hint;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-body-sm font-semibold">
        {label}
      </label>
      <div className={`${BOX_BASE}${hasError ? BOX_INVALID : BOX_DEFAULT}`}>
        <input
          id={id}
          aria-invalid={hasError}
          aria-describedby={message ? `${id}-message` : undefined}
          className={`h-full min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:font-normal placeholder:text-ink-muted autofill:[transition:background-color_600000s_0s,color_600000s_0s] ${className}`}
          {...inputProps}
        />
        {endAdornment}
      </div>
      {children}
      {message && (
        <span
          id={`${id}-message`}
          className={`flex items-center gap-1.5 text-[13px] leading-[18px] font-medium ${
            error ? "text-error" : "text-ink-muted"
          }`}
        >
          {error && <CircleAlert className="size-4 flex-none stroke-2" />}
          {message}
        </span>
      )}
    </div>
  );
};
