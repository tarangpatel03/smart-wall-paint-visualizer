import type { RoomType } from '@/types/landing.type'
import type { TagFamily } from '@/types/tag.type'

export type DesignSort = 'newest' | 'oldest' | 'name'

export interface DesignItem {
  id: number
  title: string
  savedLabel: string
  // Higher means saved more recently.
  savedOrder: number
  room: RoomType
  family: TagFamily
  wallColour: string
  colours: [string, string, string]
  isFavourite: boolean
}

export interface SortOption {
  value: DesignSort
  label: string
}

export interface FavouriteColour {
  name: string
  code: string
  hex: string
}
