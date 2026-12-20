import { ACCEPTED_IMAGE_TYPES, MAX_UPLOAD_BYTES } from '@/constants/upload.constant'
import type { UploadErrorKind } from '@/types/upload.type'

const BYTES_PER_MB = 1024 * 1024

export const formatFileSize = (bytes: number) => `${(bytes / BYTES_PER_MB).toFixed(1)} MB`

// Example: "3.1 of 5.0 MB".
export const getUploadedLabel = (bytes: number, percent: number) =>
  `${((bytes * percent) / 100 / BYTES_PER_MB).toFixed(1)} of ${formatFileSize(bytes)}`

export const validateImageFile = (file: File): UploadErrorKind | null => {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) return 'type'
  if (file.size > MAX_UPLOAD_BYTES) return 'size'
  return null
}
