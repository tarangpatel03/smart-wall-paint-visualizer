import { Button } from '@/components/ui/Button'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ArrowRight, Check } from 'lucide-react'
import { RoomScene } from '@/components/ui/room/RoomScene'
import { Tag } from '@/components/ui/Tag'
import { SAMPLE_ROOM_COLOUR } from '@/constants/upload.constant'
import { ROUTE_PATHS } from '@/constants/navigation.constant'
import type { UploadFile } from '@/types/upload.type'
import { formatFileSize } from '@/utils/upload.util'

export interface UploadSuccessProps {
  file: UploadFile
  onReset: () => void
}

export const UploadSuccess = ({ file, onReset }: UploadSuccessProps) => (
  <div className="flex w-full flex-col gap-[18px] text-left">
    <div className="relative h-[200px] overflow-hidden rounded-[14px] bg-linen shadow-sm md:h-[300px]">
      {file.previewUrl ? (
        <img src={file.previewUrl} alt="Preview of your room photo" className="size-full object-cover" />
      ) : (
        <RoomScene room="living" wallColour={SAMPLE_ROOM_COLOUR} />
      )}
    </div>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex min-w-0 flex-col gap-0.5">
        <b className="text-[17px] leading-6 break-all">{file.name}</b>
        <span className="text-body-sm text-ink-muted">{file.previewUrl ? formatFileSize(file.size) : 'Sample room'}</span>
      </div>
      <Tag family="aqua">
        <Check className="size-3.5 stroke-3" />
        Photo ready
      </Tag>
    </div>
    <div className="flex flex-col-reverse gap-3 md:flex-row md:items-center md:justify-between">
      <Button variant="outline" onClick={onReset}>
        Choose a different photo
      </Button>
      <ButtonLink to={ROUTE_PATHS.wallSelection} size="lg">
        Continue to wall selection
        <ArrowRight />
      </ButtonLink>
    </div>
  </div>
)
