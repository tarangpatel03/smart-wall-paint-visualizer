import { ADMIN_COLOURS } from '@/constants/adminColour.constant'
import { ADMIN_DESIGN_TRIM_COLOURS, ALL_OWNERS } from '@/constants/adminDesign.constant'
import { ADMIN_USERS } from '@/constants/adminUser.constant'
import type { AdminDesign, AdminDesignColour, AdminDesignFilters } from '@/types/adminDesign.type'
import type { AdminUser } from '@/types/adminUser.type'

export const getDesignOwner = (design: AdminDesign): AdminUser => {
  const owner = ADMIN_USERS.find((user) => user.id === design.ownerId)
  if (!owner) throw new Error(`Owner ${design.ownerId} not found`)
  return owner
}

// Index in the user list, used to pick the owner's avatar tint.
export const getOwnerIndex = (design: AdminDesign) => ADMIN_USERS.findIndex((user) => user.id === design.ownerId)

const getColourDetails = (hex: string): AdminDesignColour => {
  const match = ADMIN_COLOURS.find((colour) => colour.hex.toUpperCase() === hex.toUpperCase())
  return { hex, name: match?.name ?? 'Custom colour', code: match?.code ?? '' }
}

export const getDesignColours = (design: AdminDesign) =>
  [design.wallColour, ...ADMIN_DESIGN_TRIM_COLOURS].map(getColourDetails)

export const getDesignColoursUsed = (design: AdminDesign) =>
  [design.wallColour, ADMIN_DESIGN_TRIM_COLOURS[0]].map(getColourDetails)

// Newest first is the order of the list as given.
export const filterAndSortAdminDesigns = (designs: AdminDesign[], filters: AdminDesignFilters) => {
  const query = filters.query.trim().toLowerCase()

  const matches = designs.filter((design) => {
    const ownerName = getDesignOwner(design).name
    const matchesQuery = !query || `${design.title} ${ownerName}`.toLowerCase().includes(query)
    const matchesOwner = filters.owner === ALL_OWNERS || ownerName === filters.owner

    return matchesQuery && matchesOwner
  })

  return filters.sort === 'Owner A to Z'
    ? [...matches].sort((a, b) => getDesignOwner(a).name.localeCompare(getDesignOwner(b).name))
    : matches
}
