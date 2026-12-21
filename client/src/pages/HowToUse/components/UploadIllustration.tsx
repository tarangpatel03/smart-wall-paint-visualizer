import { Upload } from 'lucide-react'

import { RoomScene } from '@/components/ui/room/RoomScene'
import { ORIGINAL_WALL_COLOUR } from '@/constants/landing.constant'

export const UploadIllustration = () => (
  <div className="absolute inset-0 bg-sky/55">
    <div className="absolute inset-x-7 inset-y-[22px] flex items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-field/50 bg-surface">
      <div className="relative h-[68px] w-24 overflow-hidden rounded-lg shadow-md">
        <RoomScene room="living" wallColour={ORIGINAL_WALL_COLOUR} />
      </div>
      <div className="flex w-[90px] flex-col gap-2">
        <span className="text-caption font-bold">living-room.jpg</span>
        <div className="h-2 overflow-hidden rounded-sm bg-linen">
          <div className="h-full w-[68%] bg-brand-600" />
        </div>
        <Upload aria-hidden="true" className="text-brand-700" />
      </div>
    </div>
  </div>
)
