import type { ReactNode } from "react";

export interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
}

export const SectionHeading = ({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) => (
  <div className="flex max-w-[640px] flex-col gap-3">
    <span className="text-h6 tracking-[0.08em] text-ink-muted uppercase">
      {eyebrow}
    </span>
    <h2 className="font-display text-[28px] leading-[34px] md:text-h2">
      {title}
    </h2>
    <p className="text-body text-ink-soft">{description}</p>
  </div>
);
