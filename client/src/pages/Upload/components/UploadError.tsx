import { CircleAlert } from 'lucide-react'
import { UPLOAD_ERRORS } from '@/constants/upload.constant'
import type { UploadErrorKind, UploadFile } from '@/types/upload.type'
import { getButtonClassName } from '@/utils/button.util'
import { formatFileSize } from '@/utils/upload.util'

export interface UploadErrorProps {
  kind: UploadErrorKind
  file: UploadFile
}

export const UploadError = ({ kind, file }: UploadErrorProps) => {
  const copy = UPLOAD_ERRORS[kind]

  return (
    <>
      <span className="flex size-[72px] items-center justify-center rounded-[20px] bg-error text-white">
        <CircleAlert className="size-8 stroke-2" />
      </span>
      <h2 className="mt-1.5 text-h4 text-error">{copy.title}</h2>
      <p className="max-w-[420px] text-body text-ink-soft">{copy.getBody(formatFileSize(file.size))}</p>
      <span className="font-mono text-[13px] break-all text-ink-muted">{file.name}</span>
      <label htmlFor="upload-file" className={`${getButtonClassName('primary', 'md', false)} mt-1.5`}>
        Choose another photo
      </label>
    </>
  )
}
