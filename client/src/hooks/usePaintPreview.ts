import { useEffect, useMemo, useRef, useState } from "react";
import { useProject } from "@/api";
import {
  BRAND_ALL,
  createTrial,
  DOWNLOAD_MS,
  MAX_TRIALS,
  PAINT_COLOURS,
  PREVIEW_LOAD_MS,
  SAVE_MS,
  ZOOM_MIN,
  ZOOM_STEP,
} from "@/constants";
import type {
  ColourListFilter,
  CompareMode,
  FinishName,
  PaintStatus,
  PaintTrial,
} from "@/types";
import { clampZoom, filterColours } from "@/utils";

const FIRST_COLOUR_ID = PAINT_COLOURS[0].id;

// Mock preview state. Everything lives in the browser and is lost on reload.
export const usePaintPreview = (projectId: string) => {
  const project = useProject(projectId);
  const walls = useMemo(
    () => project.data?.walls.filter((wall) => !wall.isHidden) ?? [],
    [project.data],
  );
  const [trials, setTrials] = useState<PaintTrial[]>([
    createTrial(1, FIRST_COLOUR_ID, ""),
  ]);
  const [activeId, setActiveId] = useState(trials[0].id);
  const [compareMode, setCompareMode] = useState<CompareMode>("after");
  const [zoom, setZoom] = useState(ZOOM_MIN);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState(BRAND_ALL);
  const [list, setList] = useState<ColourListFilter>("all");
  const [favouriteIds, setFavouriteIds] = useState<number[]>([]);
  const [recentIds, setRecentIds] = useState<number[]>([]);
  const [status, setStatus] = useState<PaintStatus>("idle");
  const [hasChanges, setHasChanges] = useState(false);
  const [isLeaveOpen, setIsLeaveOpen] = useState(false);
  const timerRef = useRef<number>(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), PREVIEW_LOAD_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  // Once the walls arrive, trials that have no wall yet start on the first one.
  if (walls.length > 0 && trials.some((item) => item.selectedWallId === "")) {
    setTrials((current) =>
      current.map((item) =>
        item.selectedWallId === ""
          ? { ...item, selectedWallId: walls[0].id }
          : item,
      ),
    );
  }

  const trial = trials.find((item) => item.id === activeId) ?? trials[0];
  const colours = filterColours({
    search,
    brand,
    list,
    favouriteIds,
    recentIds,
  });
  const hasFilters = search !== "" || brand !== BRAND_ALL || list !== "all";

  const markChanged = () => {
    setHasChanges(true);
    setStatus("idle");
  };

  const updateTrial = (changes: Partial<PaintTrial>) => {
    setTrials((current) =>
      current.map((item) =>
        item.id === trial.id ? { ...item, ...changes } : item,
      ),
    );
    markChanged();
  };

  const addTrial = () => {
    if (trials.length >= MAX_TRIALS) return;
    const created = createTrial(
      trials.length + 1,
      trial.colourId,
      walls[0]?.id ?? "",
    );
    setTrials((current) => [
      ...current,
      {
        ...created,
        finish: trial.finish,
        opacity: trial.opacity,
        brightness: trial.brightness,
      },
    ]);
    setActiveId(created.id);
    markChanged();
  };

  const chooseColour = (colourId: number) => {
    if (trial.isDualTone) {
      updateTrial({
        wallColourIds: {
          ...trial.wallColourIds,
          [trial.selectedWallId]: colourId,
        },
      });
    } else {
      updateTrial({ colourId });
    }
    setRecentIds((current) =>
      [colourId, ...current.filter((id) => id !== colourId)].slice(0, 8),
    );
  };

  const toggleDualTone = () => {
    const isDualTone = !trial.isDualTone;
    updateTrial({
      isDualTone,
      wallColourIds: isDualTone
        ? Object.fromEntries(
            walls.map((wall) => [
              wall.id,
              trial.wallColourIds[wall.id] ?? trial.colourId,
            ]),
          )
        : {},
    });
  };

  const toggleFavourite = (colourId: number) =>
    setFavouriteIds((current) =>
      current.includes(colourId)
        ? current.filter((id) => id !== colourId)
        : [...current, colourId],
    );

  const clearFilters = () => {
    setSearch("");
    setBrand(BRAND_ALL);
    setList("all");
  };

  const runMock = (
    next: PaintStatus,
    duration: number,
    onDone?: () => void,
  ) => {
    window.clearTimeout(timerRef.current);
    setStatus(next === "saved" ? "saving" : next);
    timerRef.current = window.setTimeout(() => {
      setStatus(next);
      onDone?.();
    }, duration);
  };

  const save = (onDone?: () => void) =>
    runMock("saved", SAVE_MS, () => {
      setHasChanges(false);
      onDone?.();
    });

  const download = () => runMock("downloaded", DOWNLOAD_MS);

  return {
    project: project.data,
    walls,
    isProjectLoading: project.isPending,
    isProjectError: project.isError,
    retryProject: () => void project.refetch(),
    trials,
    trial,
    compareMode,
    zoom,
    isLoading,
    search,
    brand,
    list,
    colours,
    hasFilters,
    favouriteIds,
    recentIds,
    status,
    hasChanges,
    isLeaveOpen,
    setActiveId,
    setCompareMode,
    setSearch,
    setBrand,
    setList,
    setIsLeaveOpen,
    addTrial,
    chooseColour,
    toggleDualTone,
    toggleFavourite,
    clearFilters,
    save,
    download,
    zoomIn: () => setZoom((current) => clampZoom(current + ZOOM_STEP)),
    zoomOut: () => setZoom((current) => clampZoom(current - ZOOM_STEP)),
    fitView: () => setZoom(ZOOM_MIN),
    selectWall: (selectedWallId: string) => updateTrial({ selectedWallId }),
    setOpacity: (opacity: number) => updateTrial({ opacity }),
    setBrightness: (brightness: number) => updateTrial({ brightness }),
    setFinish: (finish: FinishName) => updateTrial({ finish }),
    dismissStatus: () => setStatus("idle"),
  };
};

export type PaintController = ReturnType<typeof usePaintPreview>;
