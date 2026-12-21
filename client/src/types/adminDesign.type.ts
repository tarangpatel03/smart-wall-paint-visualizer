import type { RoomType } from '@/types/landing.type'

export type AdminDesignSort = 'Newest first' | 'Owner A to Z'

export interface AdminDesign {
  id: number
  title: string
  // Matches an AdminUser id.
  ownerId: number
  date: string
  room: RoomType
  wallColour: string
}

export type AdminDesignOwnerFilter = string

export interface AdminDesignFilters {
  query: string
  owner: AdminDesignOwnerFilter
  sort: AdminDesignSort
}

export interface AdminDesignColour {
  hex: string
  name: string
  code: string
}
