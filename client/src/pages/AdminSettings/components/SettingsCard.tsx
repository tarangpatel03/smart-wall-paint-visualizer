import type { ReactNode } from "react";

export interface SettingsCardProps {
  title: string;
  description: string;
  children: ReactNode;
}

export const SettingsCard = ({
  title,
  description,
  children,
}: SettingsCardProps) => (
  <section className="grid gap-4 rounded-[22px] bg-surface p-5 shadow-sm ring-1 ring-line md:grid-cols-[200px_minmax(0,1fr)] md:gap-6 xl:grid-cols-[240px_minmax(0,1fr)] xl:gap-8 xl:p-7">
    <div className="flex flex-col gap-1">
      <h2 className="text-h5 font-bold">{title}</h2>
      <span className="text-body-sm text-ink-muted">{description}</span>
    </div>
    <div className="flex flex-col gap-5">{children}</div>
  </section>
);
