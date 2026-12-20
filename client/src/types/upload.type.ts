import type { ComponentType } from 'react'

import type { IconProps } from '@/types/icon.type'
import type { TagFamily } from '@/types/tag.type'

export type UploadPhase = 'idle' | 'over' | 'uploading' | 'success' | 'error'

export type UploadErrorKind = 'type' | 'size'

export interface UploadFile {
  name: string
  // Size in bytes.
  size: number
  // Null for the sample room, which has no real photo.
  previewUrl: string | null
}

export interface UploadErrorCopy {
  title: string
  getBody: (sizeLabel: string) => string
}

export interface PhotoTip {
  title: string
  description: string
  family: TagFamily
  icon: ComponentType<IconProps>
}
