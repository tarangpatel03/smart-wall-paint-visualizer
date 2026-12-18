import type { FinishOption } from '@/types/landing.type'

export interface FinishBallProps {
  hex: string
  finish: FinishOption
}

// A paint ball. The glare grows from matte to gloss.
export const FinishBall = ({ hex, finish }: FinishBallProps) => (
  <span className="relative block size-[34px] overflow-hidden rounded-full after:absolute after:inset-0 after:rounded-full after:shadow-[inset_-4px_-5px_8px_rgb(0_0_0/0.14)]">
    <svg viewBox="0 0 34 34" aria-hidden="true" className="block size-full">
      <circle cx="17" cy="17" r="17" fill={hex} />
      <ellipse
        cx={7 + finish.glareWidth / 2}
        cy={6 + finish.glareHeight / 2}
        rx={finish.glareWidth / 2}
        ry={finish.glareHeight / 2}
        fill="#fff"
        fillOpacity={finish.glareOpacity}
        className={finish.glareBlurClassName}
      />
    </svg>
  </span>
)
