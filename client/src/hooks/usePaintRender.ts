import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import type { Colour, Wall, PaintTrial } from "@shared";

import { useSegmentation } from "@/api";
import { PAINT_MAX_SIDE } from "@/constants";
import {
  getFinishSheen,
  getWallSettings,
  getLuminance,
  getMeanLuminance,
  getWallColour,
  getWallMask,
  paintWall,
  separateMasks,
  getWallShapes,
} from "@/utils";

interface PreparedWall {
  id: string;
  mask: Uint8ClampedArray;
}

// The photo's pixels and what the engine needs per wall. Built once per photo.
interface PreparedPhoto {
  width: number;
  height: number;
  base: Uint8ClampedArray;
  lum: Float32Array;
  // Average light of all walls together.
  mean: number;
  walls: PreparedWall[];
}

export interface PaintRenderOptions {
  imageUrl: string;
  walls: Wall[];
  colours: Colour[];
  trial: PaintTrial;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  // Tells when the canvas holds the painted photo. Must be stable.
  onPainted: (isPainted: boolean) => void;
}

// Paints the trial on the user's photo, in the browser.
export const usePaintRender = ({
  imageUrl,
  walls,
  colours,
  trial,
  canvasRef,
  onPainted,
}: PaintRenderOptions) => {
  const preparedRef = useRef<PreparedPhoto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  // Changes when the photo is ready, so the paint effect runs.
  const [readyKey, setReadyKey] = useState(0);
  // Only detected-area walls need the room analysed.
  const needsSegments = walls.some((wall) =>
    getWallShapes(wall).some((shape) => shape.kind === "segment"),
  );
  const segmentation = useSegmentation(needsSegments ? imageUrl : undefined);
  const isSegmenting = needsSegments && segmentation.isPending;
  const segments = segmentation.data;

  useEffect(() => {
    let isCancelled = false;
    preparedRef.current = null;
    setIsLoading(true);
    setIsError(false);
    onPainted(false);
    // Masks wait for the analysis; a failed one leaves segments empty.
    if (isSegmenting) return;

    const image = new Image();
    // Needed to read the pixels back from a photo on another domain.
    image.crossOrigin = "anonymous";
    image.onload = () => {
      if (isCancelled) return;
      try {
        const scale = Math.min(
          1,
          PAINT_MAX_SIDE / Math.max(image.naturalWidth, image.naturalHeight),
        );
        const width = Math.round(image.naturalWidth * scale);
        const height = Math.round(image.naturalHeight * scale);
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d");
        if (!context) throw new Error("No canvas");
        context.drawImage(image, 0, 0, width, height);
        const base = context.getImageData(0, 0, width, height).data;
        const lum = getLuminance(base);
        const { separated, coverage } = separateMasks(
          walls.map((wall) => getWallMask(wall, width, height, segments)),
          width * height,
        );
        preparedRef.current = {
          width,
          height,
          base,
          lum,
          mean: getMeanLuminance(lum, coverage),
          walls: walls.map((wall, index) => ({
            id: wall.id,
            mask: separated[index],
          })),
        };
        setIsLoading(false);
        setReadyKey((current) => current + 1);
      } catch {
        // Reading pixels fails when the photo's server does not allow it.
        setIsError(true);
        setIsLoading(false);
      }
    };
    image.onerror = () => {
      if (isCancelled) return;
      setIsError(true);
      setIsLoading(false);
    };
    image.src = imageUrl;

    return () => {
      isCancelled = true;
    };
  }, [imageUrl, walls, attempt, isSegmenting, segments, onPainted]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const prepared = preparedRef.current;
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d");
      if (!prepared || !canvas || !context) return;

      canvas.width = prepared.width;
      canvas.height = prepared.height;
      const out = new Uint8ClampedArray(prepared.base);
      prepared.walls.forEach(({ id, mask }) => {
        const colour = getWallColour(colours, trial, id);
        if (!colour) return;
        const { opacity, brightness, finish } = getWallSettings(trial, id);
        paintWall(out, prepared.lum, mask, prepared.mean, {
          hex: colour.hex,
          opacity,
          brightness,
          sheen: getFinishSheen(finish),
        });
      });
      context.putImageData(
        new ImageData(out, prepared.width, prepared.height),
        0,
        0,
      );
      onPainted(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [readyKey, trial, colours, canvasRef, onPainted]);

  return {
    isLoading,
    isError,
    isSegmenting,
    progress: segmentation.progress,
    retry: () => setAttempt((current) => current + 1),
  };
};
