import { ChipCard, ColourBlock, Tag } from "@/components/ui";
import { RoomScene } from "@/components/ui/room";
import { AUTH_PANELS, SAMPLE_COLOURS } from "@/constants";
import type { AuthMode } from "@/types";

export interface AuthPanelProps {
  mode: AuthMode;
}

const PANEL_SWATCHES = SAMPLE_COLOURS.slice(0, 5);

export const AuthPanel = ({ mode }: AuthPanelProps) => {
  const { title, text, colour } = AUTH_PANELS[mode];

  return (
    <aside
      aria-label="Welcome"
      className="flex flex-col justify-center gap-4 overflow-hidden rounded-organic bg-brand-50 p-5 shadow-[inset_0_0_0_1.5px_var(--color-brand-100)] md:flex-row md:items-center md:gap-8 md:p-8 lg:flex-col lg:items-stretch lg:gap-6 lg:p-10 xl:p-14"
    >
      <div className="flex flex-col gap-4 md:flex-1 lg:flex-none">
        <Tag family="aqua" className="self-start">
          Wall paint visualizer
        </Tag>
        <h2 className="font-display text-[28px] leading-[34px] md:text-h2">
          {title}
        </h2>
        <p className="hidden max-w-[460px] text-body-lg text-ink-soft md:block">
          {text}
        </p>
      </div>
      <div className="flex flex-col gap-3.5 md:flex-1 lg:flex-none">
        <div className="relative h-[150px] overflow-hidden rounded-organic bg-white shadow-md md:h-60 lg:h-[300px] xl:h-[340px]">
          <RoomScene room="living" wallColour={colour.hex} />
          <div className="absolute bottom-[18px] left-[18px] w-[200px]">
            <ChipCard family="oat" hole>
              <ColourBlock
                hex={colour.hex}
                className="absolute inset-y-0 left-0 z-[3] w-2.5"
              />
              <div className="flex flex-col py-3 pr-3.5 pl-[26px]">
                <span className="font-display text-[18px] leading-6">
                  {colour.name}
                </span>
                <span className="font-mono text-caption text-ink-muted">
                  {colour.code}
                </span>
              </div>
            </ChipCard>
          </div>
        </div>
        <div className="hidden items-center gap-2.5 md:flex">
          {PANEL_SWATCHES.map((swatch) => (
            <ColourBlock
              key={swatch.id}
              hex={swatch.hex}
              className="size-9 flex-none rounded-xl"
            />
          ))}
          <span className="ml-1.5 text-caption text-ink-muted">
            Try real colours before you buy paint
          </span>
        </div>
      </div>
    </aside>
  );
};
