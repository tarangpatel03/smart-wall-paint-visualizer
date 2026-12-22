import { ColourBlock } from "@/components/ui";
import { Check } from "lucide-react";
import type { ColourSample } from "@/types";

export interface ColourCardProps {
  colour: ColourSample;
  isSelected: boolean;
  onSelect: (id: number) => void;
}

export const ColourCard = ({
  colour,
  isSelected,
  onSelect,
}: ColourCardProps) => (
  <a
    href="#try"
    aria-label={`Try ${colour.name} on the wall`}
    onClick={() => onSelect(colour.id)}
    className={`relative flex flex-col overflow-hidden rounded-2xl bg-surface transition focus-visible:shadow-ring focus-visible:outline-none ${
      isSelected
        ? "shadow-[0_0_0_2px_var(--color-brand-600),var(--shadow-md)]"
        : "shadow-sm hover:-translate-y-0.5 hover:shadow-md"
    }`}
  >
    {isSelected && (
      <span className="absolute top-2 right-2 z-[2] flex size-[22px] items-center justify-center rounded-full bg-brand-600 text-white shadow-[0_0_0_2px_#fff]">
        <Check className="size-3.5 stroke-3" />
      </span>
    )}
    <ColourBlock hex={colour.hex} className="h-[84px] w-full rounded-none" />
    <span className="flex flex-col gap-px px-2.5 pt-2 pb-2.5">
      <span className="font-display text-body-sm leading-[18px]">
        {colour.name}
      </span>
      <span className="font-mono text-[11px] leading-[14px] text-ink-muted">
        {colour.code}
      </span>
    </span>
  </a>
);
