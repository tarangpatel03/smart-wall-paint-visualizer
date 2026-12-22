import type { ChangeEvent } from "react";
import { useState } from "react";

// Position of a before and after slider, from 0 to 100.
export const useCompareSlider = (initialPosition = 50) => {
  const [position, setPosition] = useState(initialPosition);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) =>
    setPosition(Number(event.target.value));

  return { position, handleChange };
};
