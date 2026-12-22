import { useState } from "react";

import { FINISHES, SAMPLE_COLOURS } from "@/constants";

// Colour and finish chosen for the live preview on the landing page.
export const useLandingPreview = () => {
  const [colourId, setColourId] = useState(SAMPLE_COLOURS[0].id);
  const [finishIndex, setFinishIndex] = useState(1);

  const colour =
    SAMPLE_COLOURS.find((item) => item.id === colourId) ?? SAMPLE_COLOURS[0];
  const finish = FINISHES[finishIndex];

  return {
    colour,
    finish,
    selectColour: setColourId,
    selectFinish: setFinishIndex,
  };
};
