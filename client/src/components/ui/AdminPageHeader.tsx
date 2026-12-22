import type { ReactNode } from "react";

export interface AdminPageHeaderProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export const AdminPageHeader = ({
  title,
  description,
  children,
}: AdminPageHeaderProps) => (
  <div className="flex flex-wrap items-end justify-between gap-4">
    <div className="flex flex-col gap-1.5">
      <h1 className="font-display text-h2">{title}</h1>
      <p className="text-body text-ink-soft">{description}</p>
    </div>
    {children}
  </div>
);
