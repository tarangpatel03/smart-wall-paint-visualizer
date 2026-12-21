import { Bookmark, Download } from 'lucide-react'

import { CompareIcon } from '@/components/ui/icons/CompareIcon'
import { RoomScene } from '@/components/ui/room/RoomScene'
import { ORIGINAL_WALL_COLOUR, SAMPLE_COLOURS } from '@/constants/landing.constant'
import { getButtonClassName } from '@/utils/button.util'

export const SaveIllustration = () => (
  <>
    <RoomScene room="living" wallColour={SAMPLE_COLOURS[0].hex} />
    <div className="absolute inset-0 [clip-path:inset(0_50%_0_0)]">
      <RoomScene room="living" wallColour={ORIGINAL_WALL_COLOUR} />
    </div>
    <div aria-hidden="true" className="absolute inset-y-0 left-1/2 -ml-[1.5px] w-[3px] bg-white shadow-[0_0_8px_rgb(0_0_0/0.3)]" />
    <span
      aria-hidden="true"
      className="absolute top-1/2 left-1/2 -mt-5 -ml-5 flex size-10 items-center justify-center rounded-full bg-white text-brand-700 shadow-md"
    >
      <CompareIcon className="size-[22px]" />
    </span>
    <div aria-hidden="true" className="pointer-events-none absolute right-2.5 bottom-2.5 flex gap-2">
      <span className={getButtonClassName('outline', 'sm', true)}>
        <Download className="size-[18px]" />
      </span>
      <span className={getButtonClassName('primary', 'sm', false)}>
        <Bookmark className="size-[18px]" /> Save
      </span>
    </div>
  </>
)
