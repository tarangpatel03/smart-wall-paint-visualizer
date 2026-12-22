import type { AppliedColour } from "@/utils";

export interface AppliedColoursProps {
  items: AppliedColour[];
}

export const AppliedColours = ({ items }: AppliedColoursProps) => (
  <div className="flex flex-col gap-2">
    <b className="font-display text-h6 font-normal">Applied colours</b>
    <ul className="flex flex-col gap-2">
      {items.map(({ colour, wallNames }) => (
        <li key={colour.id} className="flex items-center gap-3">
          <span
            aria-hidden
            className="size-8 flex-none rounded-lg shadow-[inset_0_0_0_1.5px_rgb(0_0_0/0.1)]"
            style={{ backgroundColor: colour.hex }}
          />
          <span className="flex min-w-0 flex-1 flex-col">
            <b className="truncate text-body-sm font-bold">{colour.name}</b>
            <span className="truncate text-caption text-ink-soft">
              {wallNames.join(", ")}
            </span>
          </span>
          <span className="font-mono text-caption text-ink-muted">
            {colour.code}
          </span>
        </li>
      ))}
    </ul>
  </div>
);
