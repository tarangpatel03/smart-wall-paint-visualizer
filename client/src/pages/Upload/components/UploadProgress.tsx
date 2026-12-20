import { Button } from '@/components/ui/Button'
import { RoomScene } from '@/components/ui/room/RoomScene'
import { SAMPLE_ROOM_COLOUR } from '@/constants/upload.constant'
import type { UploadFile } from '@/types/upload.type'
import { getUploadedLabel } from '@/utils/upload.util'

export interface UploadProgressProps {
  file: UploadFile
  progress: number
  onCancel: () => void
}

export const UploadProgress = ({ file, progress, onCancel }: UploadProgressProps) => (
  <>
    <div className="relative h-[132px] w-[200px] max-w-[70%] overflow-hidden rounded-[14px] bg-linen shadow-md">
      {file.previewUrl ? (
        <img src={file.previewUrl} alt="" className="size-full object-cover" />
      ) : (
        <RoomScene room="living" wallColour={SAMPLE_ROOM_COLOUR} />
      )}
    </div>
    <b className="text-[17px] leading-6 break-all">{file.name}</b>
    <div className="flex w-[min(420px,90%)] flex-col gap-2">
      <progress
        value={progress}
        max={100}
        aria-label="Upload progress"
        className="h-3 w-full appearance-none overflow-hidden rounded-full bg-linen shadow-[inset_0_0_0_1px_var(--color-line)] [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-brand-600 [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-brand-600 [&::-webkit-progress-value]:transition-[width]"
      />
      <span className="text-body-sm text-ink-muted">
        Uploading · {progress}% · {getUploadedLabel(file.size, progress)}
      </span>
    </div>
    <Button variant="ghost" onClick={onCancel}>
      Cancel
    </Button>
  </>
)
