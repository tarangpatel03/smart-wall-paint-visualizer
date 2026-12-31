import { ChevronDown, ChevronUp } from "lucide-react";
import type { Colour, Wall, WallSettings } from "@shared";

import { Button } from "@/components/ui";
import { FINISHES } from "@/constants";
import { AdjustControls } from "./AdjustControls";

export interface SectionCardProps {
  wall: Wall;
  // Undefined while the colours load.
  colour: Colour | undefined;
  settings: WallSettings;
  quickColours: Colour[];
  isOpen: boolean;
  onOpen: () => void;
  onChooseColour: (id: string) => void;
  onBrowse: () => void;
  onChange: (changes: Partial<WallSettings>) => void;
}

export const SectionCard = ({
  wall,
  colour,
  settings,
  quickColours,
  isOpen,
  onOpen,
  onChooseColour,
  onBrowse,
  onChange,
}: SectionCardProps) => {
  const subtitle = !colour
    ? "Loading colour…"
    : isOpen
      ? `${colour.name} · ${colour.code}`
      : `${colour.name} · ${settings.finish} · ${settings.opacity}%`;
  const Chevron = isOpen ? ChevronUp : ChevronDown;

  return (
    <li
      className={`flex flex-col gap-3.5 rounded-2xl p-3.5 ${
        isOpen
          ? "shadow-[inset_0_0_0_2.5px_var(--color-brand-600)]"
          : "shadow-[inset_0_0_0_1.5px_var(--color-line)]"
      }`}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onOpen}
        className="flex cursor-pointer items-center gap-3 text-left focus-visible:shadow-ring focus-visible:outline-none"
      >
        <span
          aria-hidden
          className="size-9 flex-none rounded-lg bg-linen shadow-[inset_0_0_0_1.5px_rgb(0_0_0/0.1)]"
          style={colour ? { backgroundColor: colour.hex } : undefined}
        />
        <span className="flex min-w-0 flex-1 flex-col">
          <b className="truncate text-body font-bold">{wall.name}</b>
          <span className="truncate text-body-sm text-ink-soft">
            {subtitle}
          </span>
        </span>
        <Chevron className="size-5 flex-none text-ink-muted" />
      </button>

      {isOpen && (
        <>
          <div className="grid grid-cols-6 gap-2">
            {quickColours.map((item) => (
              <button
                key={item.id}
                type="button"
                title={item.name}
                aria-label={`${item.name}, ${item.code}`}
                aria-pressed={item.id === colour?.id}
                onClick={() => onChooseColour(item.id)}
                style={{ backgroundColor: item.hex }}
                className={`h-11 cursor-pointer rounded-[10px] shadow-[inset_0_0_0_1.5px_rgb(0_0_0/0.1)] focus-visible:shadow-ring focus-visible:outline-none ${
                  item.id === colour?.id
                    ? "ring-2 ring-brand-600 ring-offset-2 ring-offset-surface"
                    : ""
                }`}
              />
            ))}
          </div>
          <Button variant="outline" size="sm" onClick={onBrowse}>
            Browse all colours
          </Button>
          <AdjustControls
            settings={settings}
            availableFinishes={
              colour?.finishes ?? FINISHES.map((finish) => finish.name)
            }
            onChange={onChange}
          />
        </>
      )}
    </li>
  );
};
