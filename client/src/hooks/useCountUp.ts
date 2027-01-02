import { useEffect, useState } from "react";

import { getCountUpText } from "@/utils";

const DURATION_MS = 800;

// The text of a stat as it counts up from zero. Reduced motion shows it at once.
export const useCountUp = (value: string) => {
  const [progress, setProgress] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0,
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let start: number | undefined;
    const step = (time: number) => {
      start ??= time;
      const ratio = Math.min((time - start) / DURATION_MS, 1);
      setProgress(1 - (1 - ratio) ** 3);
      if (ratio < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frame);
  }, []);

  return getCountUpText(value, progress);
};
