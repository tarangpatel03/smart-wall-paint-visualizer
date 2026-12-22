import type { ComponentProps, ReactNode } from "react";

export interface SwitchProps extends Omit<ComponentProps<"input">, "type"> {
  children: ReactNode;
}

// On/off toggle built on a hidden checkbox. The label sits to the right.
export const Switch = ({
  children,
  className = "",
  ...inputProps
}: SwitchProps) => (
  <label className={`flex h-12 cursor-pointer items-center gap-3 ${className}`}>
    <input
      type="checkbox"
      role="switch"
      className="peer sr-only"
      {...inputProps}
    />
    <span className="relative h-7 w-12 flex-none rounded-full bg-line transition-colors after:absolute after:top-1 after:left-1 after:size-5 after:rounded-full after:bg-white after:shadow-sm after:transition-transform peer-checked:bg-brand-600 peer-checked:after:translate-x-5 peer-focus-visible:shadow-ring" />
    <span className="text-body font-semibold">{children}</span>
  </label>
);
