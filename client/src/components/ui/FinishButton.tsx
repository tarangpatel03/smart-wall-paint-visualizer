import { FinishBall } from "./FinishBall";
import type { FinishOption } from "@/types";

export interface FinishButtonProps {
  finish: FinishOption;
  hex: string;
  isSelected: boolean;
  onSelect: () => void;
}

export const FinishButton = ({
  finish,
  hex,
  isSelected,
  onSelect,
}: FinishButtonProps) => (
  <button
    type="button"
    aria-pressed={isSelected}
    onClick={onSelect}
    className={`flex flex-1 cursor-pointer flex-col items-center gap-1.5 rounded-2xl px-1.5 pt-2.5 pb-2 text-[13px] leading-4 font-bold press focus-visible:shadow-ring focus-visible:outline-none sm:w-[84px] sm:flex-none ${
      isSelected
        ? "bg-brand-50 text-brand-800 shadow-[inset_0_0_0_2px_var(--color-brand-600),inset_0_-3px_0_var(--color-brand-600)] not-disabled:active:bg-brand-100 not-disabled:active:shadow-[inset_0_0_0_2px_var(--color-brand-600)]"
        : "bg-surface text-ink-soft shadow-[inset_0_0_0_1.5px_var(--color-line),inset_0_-3px_0_var(--color-line)] hover:bg-linen not-disabled:active:bg-line not-disabled:active:shadow-[inset_0_0_0_1.5px_var(--color-line)]"
    }`}
  >
    <FinishBall hex={hex} finish={finish} />
    {finish.name}
  </button>
);
