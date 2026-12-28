import { Link } from "react-router";
import type { Colour, Wall, PaintTrial } from "@shared";

import { getWallColour } from "@/utils";

export interface WallPickerProps {
  walls: Wall[];
  colours: Colour[];
  trial: PaintTrial;
  editWallsPath: string;
  onToggleDualTone: () => void;
  onSelectWall: (id: string) => void;
}

export const WallPicker = ({
  walls,
  colours,
  trial,
  editWallsPath,
  onToggleDualTone,
  onSelectWall,
}: WallPickerProps) => (
  <div className="flex flex-col gap-3">
    <div className="flex items-center justify-between">
      <b className="font-display text-h6 font-normal">Walls</b>
      <Link
        to={editWallsPath}
        className="text-body-sm font-bold text-brand-700 underline underline-offset-[3px] focus-visible:shadow-ring focus-visible:outline-none"
      >
        Edit walls
      </Link>
    </div>

    <button
      type="button"
      role="switch"
      aria-checked={trial.isDualTone}
      onClick={onToggleDualTone}
      className="flex cursor-pointer items-center gap-3 rounded-xl bg-linen p-3 text-left focus-visible:shadow-ring focus-visible:outline-none"
    >
      <span className="flex min-w-0 flex-1 flex-col">
        <b className="text-body-sm font-bold">Dual-tone</b>
        <span className="text-caption text-ink-soft">
          A different colour on each wall
        </span>
      </span>
      <span
        aria-hidden
        className={`flex h-6 w-11 flex-none items-center rounded-full p-0.5 ${trial.isDualTone ? "bg-brand-600" : "bg-line"}`}
      >
        <span
          className={`size-5 rounded-full bg-white shadow-xs transition-transform ${trial.isDualTone ? "translate-x-5" : ""}`}
        />
      </span>
    </button>

    <ul className="flex flex-col gap-2">
      {walls.map((wall) => {
        const isSelected = trial.isDualTone && wall.id === trial.selectedWallId;
        const colour = getWallColour(colours, trial, wall.id);
        return (
          <li key={wall.id}>
            <button
              type="button"
              disabled={!trial.isDualTone}
              aria-pressed={isSelected}
              onClick={() => onSelectWall(wall.id)}
              className={`flex w-full items-center gap-3 rounded-xl bg-surface p-2.5 text-left focus-visible:shadow-ring focus-visible:outline-none enabled:cursor-pointer enabled:hover:bg-linen ${
                isSelected
                  ? "shadow-[inset_0_0_0_2.5px_var(--color-brand-600)]"
                  : "shadow-[inset_0_0_0_1.5px_var(--color-line)]"
              }`}
            >
              <span className="flex size-7 flex-none items-center justify-center rounded-lg bg-butter text-body-sm font-bold text-butter-ink">
                {wall.no}
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <b className="text-body-sm font-bold">{wall.name}</b>
                <span className="truncate text-caption text-ink-soft">
                  {colour
                    ? `${colour.name} · ${colour.code}`
                    : "Loading colour…"}
                </span>
              </span>
              <span
                aria-hidden
                className="size-6 flex-none rounded-full bg-linen shadow-[inset_0_0_0_1.5px_rgb(0_0_0/0.1)]"
                style={colour ? { backgroundColor: colour.hex } : undefined}
              />
            </button>
          </li>
        );
      })}
    </ul>
    <p className="text-caption text-ink-muted">
      {trial.isDualTone
        ? "Pick a wall, then pick a colour. Its outline shows on the photo."
        : "One colour goes on every wall. Turn on dual-tone to choose a wall."}
    </p>
  </div>
);
