import type { AdminDesign, Colour } from "@shared";

import { ALL_OWNERS } from "@/constants";
import type { AdminDesignFilters } from "@/types";

// Colours the design uses, in its own order. Colours not loaded are skipped.
export const getDesignColours = (design: AdminDesign, colours: Colour[]) =>
  design.colourIds.flatMap(
    (id) => colours.find((colour) => colour.id === id) ?? [],
  );

// shortcut: owners with the same name share one option, use ids when that confuses admins.
export const getOwnerOptions = (designs: AdminDesign[]) => [
  ALL_OWNERS,
  ...[...new Set(designs.map(({ owner }) => owner.name))].sort((a, b) =>
    a.localeCompare(b),
  ),
];

// Newest first is the order of the list as given.
export const filterAndSortAdminDesigns = (
  designs: AdminDesign[],
  filters: AdminDesignFilters,
) => {
  const query = filters.query.trim().toLowerCase();

  const matches = designs.filter(({ name, owner }) => {
    const matchesQuery =
      !query ||
      `${name} ${owner.name} ${owner.email}`.toLowerCase().includes(query);
    const matchesOwner =
      filters.owner === ALL_OWNERS || owner.name === filters.owner;

    return matchesQuery && matchesOwner;
  });

  return filters.sort === "Owner A to Z"
    ? [...matches].sort((a, b) => a.owner.name.localeCompare(b.owner.name))
    : matches;
};
