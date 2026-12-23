import { useState } from "react";

import { ZOOM_MIN, ZOOM_STEP } from "@/constants";
import type { ViewState } from "@/types";
import { clampZoom } from "@/utils";

const INITIAL_VIEW: ViewState = { zoom: ZOOM_MIN, panX: 0, panY: 0 };

// Percent of the canvas that the photo may be moved by while zoomed in.
const getPanLimit = (zoom: number) => ((zoom - 1) * 100) / 2;

const clampView = (view: ViewState): ViewState => {
  const limit = getPanLimit(view.zoom);
  return {
    zoom: view.zoom,
    panX: Math.min(limit, Math.max(-limit, view.panX)),
    panY: Math.min(limit, Math.max(-limit, view.panY)),
  };
};

// Zoom and pan of a photo canvas. Pan is in percent of the frame.
export const useCanvasView = () => {
  const [view, setView] = useState<ViewState>(INITIAL_VIEW);

  const zoomBy = (step: number) =>
    setView((current) =>
      clampView({ ...current, zoom: clampZoom(current.zoom + step) }),
    );

  return {
    view,
    zoomIn: () => zoomBy(ZOOM_STEP),
    zoomOut: () => zoomBy(-ZOOM_STEP),
    fitView: () => setView(INITIAL_VIEW),
    panBy: (dx: number, dy: number) =>
      setView((current) =>
        clampView({
          ...current,
          panX: current.panX + dx,
          panY: current.panY + dy,
        }),
      ),
  };
};
