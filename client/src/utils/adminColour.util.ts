import { ALL_BRANDS, ALL_STATUSES } from "@/constants";
import type { AdminColour, AdminColourFilters } from "@/types";

export const isValidHex = (hex: string) => /^#[0-9a-fA-F]{6}$/.test(hex);

export const filterAdminColours = (
  colours: AdminColour[],
  filters: AdminColourFilters,
) => {
  const query = filters.query.trim().toLowerCase();

  return colours.filter((colour) => {
    const matchesQuery =
      !query ||
      `${colour.name} ${colour.hex} ${colour.code}`
        .toLowerCase()
        .includes(query);
    const matchesBrand =
      filters.brand === ALL_BRANDS || colour.brand === filters.brand;
    const matchesStatus =
      filters.status === ALL_STATUSES || colour.status === filters.status;

    return matchesQuery && matchesBrand && matchesStatus;
  });
};

export const toggleListValue = <T>(list: T[], value: T) =>
  list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];

export const getNextColourId = (colours: AdminColour[]) =>
  Math.max(0, ...colours.map((colour) => colour.id)) + 1;
