import type { Colour } from "@shared";

import type { PaintTrial } from "@/types";

export interface SelectedColourInfoProps {
  colour: Colour;
  trial: PaintTrial;
  appliedTo: string;
}

export const SelectedColourInfo = ({
  colour,
  trial,
  appliedTo,
}: SelectedColourInfoProps) => (
  <div className="flex flex-col gap-3 rounded-xl bg-linen p-3">
    <div className="flex items-center gap-3">
      <span
        aria-hidden
        className="size-12 flex-none rounded-lg shadow-[inset_0_0_0_1.5px_rgb(0_0_0/0.1)]"
        style={{ backgroundColor: colour.hex }}
      />
      <div className="flex min-w-0 flex-col">
        <span className="text-caption font-bold text-ink-muted">
          Selected colour
        </span>
        <b className="truncate font-display text-h6 font-normal">
          {colour.name}
        </b>
        <span className="font-mono text-caption text-ink-soft">
          {colour.code} · {colour.hex}
        </span>
      </div>
    </div>
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-body-sm">
      <dt className="text-ink-soft">Brand</dt>
      <dd className="font-bold">{colour.brand}</dd>
      <dt className="text-ink-soft">Available finishes</dt>
      <dd className="font-bold">{colour.finishes.join(", ")}</dd>
      <dt className="text-ink-soft">Applied to</dt>
      <dd className="font-bold">
        {appliedTo} · {trial.finish}
      </dd>
    </dl>
  </div>
);
