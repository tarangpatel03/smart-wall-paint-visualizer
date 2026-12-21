import { APP_NAME } from '@/constants/app.constant'
import type { AdminFileTypeOption, AdminSettings } from '@/types/adminSettings.type'

export const ADMIN_SETTINGS_LOAD_MS = 900
export const ADMIN_SETTINGS_TOAST_MS = 2600

export const MIN_UPLOAD_MB = 1
export const MAX_UPLOAD_MB = 25

export const DEFAULT_ADMIN_SETTINGS: AdminSettings = {
  appName: APP_NAME,
  maxSizeMb: '10',
  allowedTypes: ['jpg', 'png'],
  defaultFinish: 'Satin',
}

export const ADMIN_FILE_TYPES: AdminFileTypeOption[] = [
  { value: 'jpg', label: 'JPG' },
  { value: 'png', label: 'PNG' },
  { value: 'webp', label: 'WebP' },
  { value: 'heic', label: 'HEIC' },
]
