import type { OptionType } from "@shared";

import { useOptions } from "@/api";

// The admin's lists, split by kind.
export const useOptionLists = () => {
  const { data, isError, refetch } = useOptions();
  const ofType = (type: OptionType) =>
    (data ?? []).filter((option) => option.type === type);
  const namesOf = (type: OptionType) => ofType(type).map(({ name }) => name);

  return {
    brands: namesOf("brand"),
    // With their dot colours.
    families: ofType("family"),
    categories: namesOf("category"),
    styles: namesOf("style"),
    isError: isError && !data,
    retry: () => void refetch(),
  };
};
