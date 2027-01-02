import { ColourBlock, FinishButton } from "@/components/ui";
import { Sun } from "lucide-react";
import { FINISHES, SAMPLE_COLOURS } from "@/constants";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import type { ColourSample, FinishOption } from "@/types";

export interface HeroPreviewProps {
  colour: ColourSample;
  finish: FinishOption;
  onSelectColour: (id: number) => void;
  onSelectFinish: (index: number) => void;
}

const HERO_SWATCHES = SAMPLE_COLOURS.slice(0, 6);

export const HeroPreview = ({
  colour,
  finish,
  onSelectColour,
  onSelectFinish,
}: HeroPreviewProps) => (
  <div id="try" className="flex scroll-mt-6 flex-col gap-4">
    <BeforeAfterSlider
      room="bedroom"
      wallColour={colour.hex}
      sheen={finish.sheen}
      className="h-[300px] rounded-organic shadow-md md:h-[420px]"
      isSweeping
    />
    <div className="flex flex-col gap-4 rounded-3xl bg-surface p-5 shadow-sm">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="relative flex min-w-0 flex-1 items-center gap-3.5 overflow-hidden rounded-2xl border border-line py-3 pr-4 pl-[26px]">
          <ColourBlock
            hex={colour.hex}
            className="absolute! inset-y-0 left-0 w-2.5"
          />
          <ColourBlock
            hex={colour.hex}
            className="size-12 flex-none rounded-xl"
          />
          <div className="flex min-w-0 flex-col">
            <span className="font-display text-xl leading-[26px]">
              {colour.name}
            </span>
            <span className="font-mono text-caption text-ink-muted">
              {colour.code} · {finish.name}
            </span>
          </div>
        </div>
        <div className="flex gap-1.5">
          {FINISHES.map((option, index) => (
            <FinishButton
              key={option.name}
              finish={option}
              hex={colour.hex}
              isSelected={option.name === finish.name}
              onSelect={() => onSelectFinish(index)}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        {HERO_SWATCHES.map((swatch) => (
          <button
            key={swatch.id}
            type="button"
            aria-label={`${swatch.name}, ${swatch.code}`}
            aria-pressed={swatch.id === colour.id}
            onClick={() => onSelectColour(swatch.id)}
            className={`cursor-pointer rounded-xl focus-visible:shadow-ring focus-visible:outline-none ${
              swatch.id === colour.id
                ? "ring-2 ring-brand-600 ring-offset-2 ring-offset-surface"
                : ""
            }`}
          >
            <ColourBlock hex={swatch.hex} className="size-[52px] rounded-xl" />
          </button>
        ))}
        <span className="ml-auto hidden self-center text-caption text-ink-muted md:inline">
          Tap a colour to repaint the wall
        </span>
      </div>
    </div>
    <div className="flex items-center gap-2.5 rounded-xl bg-butter px-3.5 py-2.5 text-butter-ink">
      <Sun className="size-[18px] flex-none" />
      <span className="text-caption font-semibold">
        Example preview. Colours on screen vary with lighting and your display.
      </span>
    </div>
  </div>
);
