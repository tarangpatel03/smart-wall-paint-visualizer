import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";

import { PATTERN_STYLE_ALL } from "@/constants";
import { useOptionLists } from "@/hooks";
import { DropdownPanel } from "./DropdownPanel";

export interface PatternStyleSelectProps {
  value: string;
  onChange: (style: string) => void;
  // Height and width of the button.
  className?: string;
}

export const PatternStyleSelect = ({
  value,
  onChange,
  className = "h-11 w-full",
}: PatternStyleSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { styles } = useOptionLists();

  return (
    <div className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={`Pattern style: ${value}`}
        onClick={() => setIsOpen((current) => !current)}
        className={`${className} flex cursor-pointer items-center gap-1 rounded-xl bg-surface px-3 shadow-[inset_0_0_0_1.5px_var(--color-field)] focus-visible:shadow-ring focus-visible:outline-none`}
      >
        <span className="truncate text-body-sm font-medium">{value}</span>
        <ChevronDown className="ml-auto size-4 flex-none text-ink-muted" />
      </button>
      {isOpen && (
        <DropdownPanel
          onClose={() => setIsOpen(false)}
          widthClassName="w-[200px]"
        >
          {[PATTERN_STYLE_ALL, ...styles].map((name) => (
            <button
              key={name}
              type="button"
              role="menuitemradio"
              aria-checked={name === value}
              onClick={() => {
                onChange(name);
                setIsOpen(false);
              }}
              className={`flex h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-[15px] hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none ${
                name === value
                  ? "bg-brand-50 font-bold text-brand-800"
                  : "font-medium"
              }`}
            >
              {name}
              {name === value && <Check className="ml-auto size-4 stroke-3" />}
            </button>
          ))}
        </DropdownPanel>
      )}
    </div>
  );
};
