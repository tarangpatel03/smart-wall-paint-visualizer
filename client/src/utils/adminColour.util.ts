import type { Colour } from "@shared";

import { ALL_BRANDS, ALL_STATUSES } from "@/constants";
import type {
  AdminColourErrors,
  AdminColourFilters,
  AdminColourForm,
} from "@/types";

export const isValidHex = (hex: string) => /^#[0-9a-fA-F]{6}$/.test(hex);

// Only the fields that are wrong have a key.
export const getAdminColourErrors = (
  form: AdminColourForm,
): AdminColourErrors => ({
  ...(!form.name.trim() && { name: "Give this colour a name." }),
  ...(!isValidHex(form.hex) && { hex: "Use a HEX like #A9C7C0." }),
  ...(!form.code.trim() && { code: "Enter the brand code." }),
  ...(!form.brand && { brand: "Choose a brand." }),
  ...(!form.family && { family: "Choose a colour family." }),
  ...(form.finishes.length === 0 && {
    finishes: "Choose at least one finish.",
  }),
});

export const filterAdminColours = (
  colours: Colour[],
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
