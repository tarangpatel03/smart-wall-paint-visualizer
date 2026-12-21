import { FINISHES } from '@/constants/landing.constant'
import { BRIGHTNESS_MAX, BRIGHTNESS_MIN, OPACITY_MAX, OPACITY_MIN } from '@/constants/paint.constant'
import type { FinishName } from '@/types/landing.type'
import type { PaintTrial } from '@/types/paint.type'
import { formatBrightness } from '@/utils/paint.util'

export interface AdjustControlsProps {
  trial: PaintTrial
  availableFinishes: FinishName[]
  onOpacityChange: (opacity: number) => void
  onFinishChange: (finish: FinishName) => void
  onBrightnessChange: (brightness: number) => void
}

const SLIDER_CLASSES = 'h-6 w-full cursor-pointer accent-brand-600'

export const AdjustControls = ({
  trial,
  availableFinishes,
  onOpacityChange,
  onFinishChange,
  onBrightnessChange,
}: AdjustControlsProps) => (
  <div className="flex flex-col gap-4">
    <label className="flex flex-col gap-1">
      <span className="flex items-center justify-between text-body-sm font-bold">
        Opacity
        <span className="font-mono font-medium text-ink-soft">{trial.opacity}%</span>
      </span>
      <input
        type="range"
        min={OPACITY_MIN}
        max={OPACITY_MAX}
        value={trial.opacity}
        onChange={(event) => onOpacityChange(Number(event.target.value))}
        className={SLIDER_CLASSES}
      />
    </label>

    <div className="flex flex-col gap-1.5">
      <span className="text-body-sm font-bold">Finish</span>
      <div role="group" aria-label="Finish" className="grid grid-cols-3 gap-2">
        {FINISHES.map((finish) => {
          const isAvailable = availableFinishes.includes(finish.name)
          return (
            <button
              key={finish.name}
              type="button"
              aria-pressed={finish.name === trial.finish}
              disabled={!isAvailable}
              onClick={() => onFinishChange(finish.name)}
              className={`h-11 cursor-pointer rounded-xl text-[15px] font-bold focus-visible:shadow-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${
                finish.name === trial.finish
                  ? 'bg-brand-600 text-white shadow-[inset_0_-3px_0_var(--color-brand-800)]'
                  : 'bg-surface text-ink shadow-[inset_0_0_0_1.5px_var(--color-field),inset_0_-3px_0_var(--color-line)] hover:bg-linen'
              }`}
            >
              {finish.name}
            </button>
          )
        })}
      </div>
    </div>

    <label className="flex flex-col gap-1">
      <span className="flex items-center justify-between text-body-sm font-bold">
        Brightness
        <span className="font-mono font-medium text-ink-soft">{formatBrightness(trial.brightness)}</span>
      </span>
      <input
        type="range"
        min={BRIGHTNESS_MIN}
        max={BRIGHTNESS_MAX}
        value={trial.brightness}
        onChange={(event) => onBrightnessChange(Number(event.target.value))}
        className={SLIDER_CLASSES}
      />
    </label>
    <p className="text-caption text-ink-muted">Applies to every painted wall in this trial.</p>
  </div>
)
