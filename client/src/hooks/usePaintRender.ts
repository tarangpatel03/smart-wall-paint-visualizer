import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import type { Colour, Wall, PaintTrial } from "@shared";

import { usePatterns, usePatternTiles, useSegmentation } from "@/api";
import { PAINT_DRAFT_SIDE, PAINT_MAX_SIDE, PAINT_SETTLE_MS } from "@/constants";
import type { PreparedPhoto } from "@/types";
import { drawTrial, getWallShapes, preparePhoto } from "@/utils";

export interface PaintRenderOptions {
  imageUrl: string;
  walls: Wall[];
  colours: Colour[];
  trial: PaintTrial;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  // Tells when the canvas holds the finished picture. Must be stable.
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
  const preparedRef = useRef<{
    full: PreparedPhoto;
    // Built the first time a pattern needs it.
    getDraft: () => PreparedPhoto;
  } | null>(null);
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

  const patternsQuery = usePatterns();
  const patterns = patternsQuery.data;
  const patternIds = walls.flatMap(
    (wall) => trial.wallPatterns?.[wall.id]?.patternId ?? [],
  );
  const hasPatterns = patternIds.length > 0;
  const {
    tiles,
    isPending: isTilePending,
    isError: isTileError,
    retry: retryTiles,
  } = usePatternTiles([
    ...new Set(
      patterns
        ?.filter((pattern) => patternIds.includes(pattern.id))
        .map((pattern) => pattern.imageUrl),
    ),
  ]);
  const isPatternError =
    hasPatterns && (patternsQuery.isLoadingError || isTileError);
  const isPatternLoading =
    hasPatterns &&
    !isPatternError &&
    (patternsQuery.isPending || isTilePending);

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
        let draft: PreparedPhoto | undefined;
        preparedRef.current = {
          full: preparePhoto(image, walls, segments, PAINT_MAX_SIDE),
          getDraft: () =>
            (draft ??= preparePhoto(image, walls, segments, PAINT_DRAFT_SIDE)),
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
    let timer: number | undefined;
    const paint = (prepared: PreparedPhoto, isFull: boolean) => {
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d");
      if (!canvas || !context) return;
      canvas.width = prepared.width;
      canvas.height = prepared.height;
      context.putImageData(
        drawTrial(prepared, trial, colours, patterns ?? [], new Map(tiles)),
        0,
        0,
      );
      // A picture that is small or missing a pattern must not be saved.
      onPainted(isFull && !isPatternLoading && !isPatternError);
    };
    const frame = window.requestAnimationFrame(() => {
      const source = preparedRef.current;
      if (!source) return;
      if (!hasPatterns) return paint(source.full, true);
      paint(source.getDraft(), false);
      timer = window.setTimeout(
        () => paint(source.full, true),
        PAINT_SETTLE_MS,
      );
    });
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [
    readyKey,
    trial,
    colours,
    patterns,
    tiles,
    hasPatterns,
    isPatternLoading,
    isPatternError,
    canvasRef,
    onPainted,
  ]);

  return {
    isLoading,
    isError,
    isSegmenting,
    progress: segmentation.progress,
    retry: () => {
      setAttempt((current) => current + 1);
      if (segmentation.isError) void segmentation.refetch();
    },
    isPatternLoading,
    isPatternError,
    retryPatterns: () => {
      if (patternsQuery.isError) void patternsQuery.refetch();
      retryTiles();
    },
  };
};
