import type { FinishName } from '@/types/landing.type'
import type { TagFamily } from '@/types/tag.type'

export type LibraryBrand = 'Sherwin-Williams' | 'Behr' | 'Benjamin Moore'

export type LibraryCategory = 'Living room' | 'Bedroom' | 'Kitchen' | 'Bathroom'

export type LibraryFamily = 'Reds' | 'Oranges' | 'Yellows' | 'Greens' | 'Blues' | 'Purples' | 'Neutrals'

export type LibraryTab = 'all' | 'favourites'

export type LibrarySort = 'name' | 'name-desc' | 'brand' | 'lightest'

export type FilterGroup = 'brand' | 'category' | 'finish' | 'family'

export interface LibraryColour {
  id: number
  name: string
  code: string
  hex: string
  brand: LibraryBrand
  family: LibraryFamily
  // Rooms the colour works well in. Also used for the Category filter.
  rooms: LibraryCategory[]
  finishes: FinishName[]
}

export interface LibraryFilters {
  brand: LibraryBrand | null
  categories: LibraryCategory[]
  finishes: FinishName[]
  families: LibraryFamily[]
}

export interface SortOption {
  value: LibrarySort
  label: string
}

export interface ActiveFilter {
  group: FilterGroup
  value: string
  tag: TagFamily
}
