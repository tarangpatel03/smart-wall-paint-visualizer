import type { ButtonSize, ButtonVariant } from "@/types";

const BASE_CLASSES =
  "inline-flex flex-none cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-bold press focus-visible:shadow-ring focus-visible:outline-none";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-600 text-white shadow-[inset_0_-3px_0_var(--color-brand-800)] hover:bg-brand-700 not-disabled:active:bg-brand-800 not-disabled:active:shadow-none",
  secondary:
    "bg-clay-100 text-clay-800 shadow-[inset_0_-3px_0_var(--color-clay-200)] hover:bg-clay-200 not-disabled:active:bg-clay-300 not-disabled:active:shadow-none",
  outline:
    "bg-surface text-ink shadow-[inset_0_0_0_1.5px_var(--color-field),inset_0_-3px_0_var(--color-line)] hover:bg-linen not-disabled:active:bg-line not-disabled:active:shadow-[inset_0_0_0_1.5px_var(--color-field)]",
  ghost:
    "bg-transparent text-brand-700 hover:bg-brand-50 not-disabled:active:bg-brand-100",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 rounded-lg px-3.5 text-[13px]",
  md: "h-11 rounded-xl px-5 text-[15px]",
  lg: "h-[52px] rounded-2xl px-6 text-[17px]",
};

const ICON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "size-9 rounded-lg text-[13px]",
  md: "size-11 rounded-xl text-[15px]",
  lg: "size-[52px] rounded-2xl text-[17px]",
};

export const getButtonClassName = (
  variant: ButtonVariant,
  size: ButtonSize,
  iconOnly: boolean,
) =>
  `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${iconOnly ? ICON_SIZE_CLASSES[size] : SIZE_CLASSES[size]}`;
