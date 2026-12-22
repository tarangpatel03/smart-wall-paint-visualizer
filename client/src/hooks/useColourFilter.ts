import { useState } from "react";

import { SAMPLE_COLOURS } from "@/constants";
import type { ColourFilter } from "@/types";

export const useColourFilter = () => {
  const [filter, setFilter] = useState<ColourFilter>("All");

  const colours = SAMPLE_COLOURS.filter(
    (colour) => filter === "All" || colour.group === filter,
  );

  return { filter, colours, setFilter };
};
