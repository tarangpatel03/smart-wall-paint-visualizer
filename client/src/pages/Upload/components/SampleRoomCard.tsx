import { Button } from '@/components/ui/Button'
import { Palette } from 'lucide-react'
import { RoomScene } from '@/components/ui/room/RoomScene'
import { SAMPLE_ROOM_COLOUR } from '@/constants/upload.constant'

export interface SampleRoomCardProps {
  onUseSample: () => void
}

export const SampleRoomCard = ({ onUseSample }: SampleRoomCardProps) => (
  <section className="flex flex-col gap-4 rounded-[20px] bg-surface p-6 shadow-sm">
    <h2 className="text-h5">No photo handy?</h2>
    <div className="flex items-center gap-4">
      <div className="relative h-[76px] w-28 flex-none overflow-hidden rounded-xl shadow-sm">
        <RoomScene room="living" wallColour={SAMPLE_ROOM_COLOUR} />
      </div>
      <p className="text-body-sm text-ink-soft">Try the tool with a sample living room.</p>
    </div>
    <Button variant="outline" onClick={onUseSample}>
      <Palette />
      Use a sample room
    </Button>
  </section>
)
