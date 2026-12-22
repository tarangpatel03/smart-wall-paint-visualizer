import type { ReactNode } from "react";

export interface ChartCardProps {
  title: string;
  subtitle: string;
  yLabels: string[];
  xLabels: string[];
  children: ReactNode;
}

export const ChartCard = ({
  title,
  subtitle,
  yLabels,
  xLabels,
  children,
}: ChartCardProps) => (
  <section className="flex flex-col gap-4 rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-line">
    <div className="flex flex-col gap-0.5">
      <h2 className="text-h5 font-bold">{title}</h2>
      <p className="text-caption text-ink-muted">{subtitle}</p>
    </div>
    <div className="flex gap-3">
      <div
        aria-hidden="true"
        className="flex h-[200px] flex-col justify-between text-caption text-ink-muted"
      >
        {yLabels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="relative h-[200px] border-b-[1.5px] border-line">
          {children}
        </div>
        <div
          aria-hidden="true"
          className="flex justify-between text-caption text-ink-muted"
        >
          {xLabels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      </div>
    </div>
  </section>
);
