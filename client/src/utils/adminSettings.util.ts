import { MAX_UPLOAD_MB, MIN_UPLOAD_MB } from '@/constants/adminSettings.constant'

// A whole number from 1 to 25.
export const isValidUploadSize = (value: string) => {
  const trimmed = value.trim()
  if (!/^\d+$/.test(trimmed)) return false
  const size = Number(trimmed)
  return size >= MIN_UPLOAD_MB && size <= MAX_UPLOAD_MB
}
