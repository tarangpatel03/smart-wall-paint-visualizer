import {
  BRIGHTNESS_MAX,
  BRIGHTNESS_MIN,
  FINISHES,
  OPACITY_MAX,
  OPACITY_MIN,
} from "@/constants";
import type { WallSettings } from "@shared";
import type { FinishName } from "@/types";
import { formatBrightness } from "@/utils";

export interface AdjustControlsProps {
  settings: WallSettings;
  availableFinishes: FinishName[];
  onChange: (changes: Partial<WallSettings>) => void;
}

const SLIDER_CLASSES = "h-6 w-full cursor-pointer accent-brand-600";

export const AdjustControls = ({
  settings,
  availableFinishes,
  onChange,
}: AdjustControlsProps) => (
  <div className="flex flex-col gap-4">
    <div role="group" aria-label="Finish" className="grid grid-cols-3 gap-2">
      {FINISHES.map((finish) => {
        const isAvailable = availableFinishes.includes(finish.name);
        return (
          <button
            key={finish.name}
            type="button"
            aria-pressed={finish.name === settings.finish}
            disabled={!isAvailable}
            onClick={() => onChange({ finish: finish.name })}
            className={`h-11 cursor-pointer rounded-xl text-[15px] font-bold press focus-visible:shadow-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${
              finish.name === settings.finish
                ? "bg-brand-600 text-white shadow-[inset_0_-3px_0_var(--color-brand-800)] not-disabled:active:bg-brand-800 not-disabled:active:shadow-none"
                : "bg-surface text-ink shadow-[inset_0_0_0_1.5px_var(--color-field),inset_0_-3px_0_var(--color-line)] hover:bg-linen not-disabled:active:bg-line not-disabled:active:shadow-[inset_0_0_0_1.5px_var(--color-field)]"
            }`}
          >
            {finish.name}
          </button>
        );
      })}
    </div>

    <label className="flex flex-col gap-1">
      <span className="flex items-center justify-between text-body-sm font-bold">
        Opacity
        <span className="font-mono font-medium text-ink-soft">
          {settings.opacity}%
        </span>
      </span>
      <input
        type="range"
        min={OPACITY_MIN}
        max={OPACITY_MAX}
        value={settings.opacity}
        onChange={(event) => onChange({ opacity: Number(event.target.value) })}
        className={SLIDER_CLASSES}
      />
    </label>

    <label className="flex flex-col gap-1">
      <span className="flex items-center justify-between text-body-sm font-bold">
        Brightness
        <span className="font-mono font-medium text-ink-soft">
          {formatBrightness(settings.brightness)}
        </span>
      </span>
      <input
        type="range"
        min={BRIGHTNESS_MIN}
        max={BRIGHTNESS_MAX}
        value={settings.brightness}
        onChange={(event) =>
          onChange({ brightness: Number(event.target.value) })
        }
        className={SLIDER_CLASSES}
      />
    </label>
  </div>
);
