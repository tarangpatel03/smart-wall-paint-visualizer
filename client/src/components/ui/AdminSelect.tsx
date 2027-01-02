import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface AdminSelectProps<T extends string> {
  label: string;
  value: T;
  options: T[];
  onChange: (value: T) => void;
}

// Filter dropdown that shows "Label value" and opens a listbox.
export const AdminSelect = <T extends string>({
  label,
  value,
  options,
  onChange,
}: AdminSelectProps<T>) => {
  const [isOpen, setIsOpen] = useState(false);

  const pick = (option: T) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div className="relative flex-none">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
        className="flex h-12 w-full min-w-[200px] cursor-pointer items-center gap-1.5 rounded-xl bg-surface px-3.5 shadow-[inset_0_0_0_1.5px_var(--color-field)] hover:shadow-[inset_0_0_0_1.5px_var(--color-ink-soft)] focus-visible:shadow-ring focus-visible:outline-none"
      >
        <span className="text-body-sm font-bold text-ink-soft">{label}</span>
        <span className="text-[15px] font-normal">{value}</span>
        <ChevronDown className="ml-auto size-5 text-ink-muted" />
      </button>
      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            tabIndex={-1}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-20 cursor-default"
          />
          <div
            role="listbox"
            aria-label={label}
            className="absolute top-14 left-0 z-30 flex max-h-80 w-full min-w-[200px] flex-col gap-0.5 overflow-y-auto rounded-2xl bg-surface p-1.5 shadow-md ring-1 ring-line origin-top enter-pop"
          >
            {options.map((option) => (
              <button
                key={option}
                type="button"
                role="option"
                aria-selected={option === value}
                onClick={() => pick(option)}
                className={`flex h-11 w-full flex-none cursor-pointer items-center gap-2 rounded-lg px-3 text-left text-[15px] hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none ${
                  option === value
                    ? "bg-brand-50 font-bold text-brand-800"
                    : "font-medium text-ink"
                }`}
              >
                {option === value && (
                  <Check className="size-4 flex-none stroke-[2.5]" />
                )}
                {option}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
