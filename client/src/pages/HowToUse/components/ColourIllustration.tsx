import { RoomScene } from '@/components/ui/room/RoomScene'
import { ORIGINAL_WALL_COLOUR, SAMPLE_COLOURS } from '@/constants/landing.constant'

const SWATCHES = SAMPLE_COLOURS.slice(0, 4)

export const ColourIllustration = () => (
  <>
    <RoomScene room="living" wallColour={SWATCHES[0].hex} />
    <div className="absolute inset-0 [clip-path:inset(0_50%_0_0)]">
      <RoomScene room="living" wallColour={ORIGINAL_WALL_COLOUR} />
    </div>
    <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2.5 rounded-2xl bg-surface/95 px-3 py-2 shadow-md">
      {SWATCHES.map(({ id, hex }, index) => (
        <span
          key={id}
          style={{ backgroundColor: hex }}
          className={`size-[30px] rounded-full shadow-[inset_0_0_0_1px_rgb(40_30_10/0.18)] ${index === 0 ? 'ring-2 ring-brand-600 ring-offset-2 ring-offset-white' : ''}`}
        />
      ))}
    </div>
  </>
)
