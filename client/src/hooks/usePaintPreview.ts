import { useEffect, useMemo, useRef, useState } from "react";
import {
  useAuth,
  useColours,
  useProject,
  useToggleFavouriteColour,
} from "@/api";
import {
  BRAND_ALL,
  createTrial,
  DOWNLOAD_MS,
  MAX_TRIALS,
  PAINT_FAVOURITE_ERROR,
  PAINT_RECENT_MAX,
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

// Mock preview state. Everything lives in the browser and is lost on reload.
export const usePaintPreview = (projectId: string) => {
  const project = useProject(projectId);
  const coloursQuery = useColours();
  const { user } = useAuth();
  const toggleFavouriteMutation = useToggleFavouriteColour();
  const walls = useMemo(
    () => project.data?.walls.filter((wall) => !wall.isHidden) ?? [],
    [project.data],
  );
  const [trials, setTrials] = useState<PaintTrial[]>([
    createTrial(1, "", ""),
  ]);
  const [activeId, setActiveId] = useState(trials[0].id);
  const [compareMode, setCompareMode] = useState<CompareMode>("after");
  const [zoom, setZoom] = useState(ZOOM_MIN);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState(BRAND_ALL);
  const [list, setList] = useState<ColourListFilter>("all");
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [favouriteError, setFavouriteError] = useState<string | null>(null);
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

  // Once the colours arrive, trials that have no colour yet start on the first one.
  const allColours = coloursQuery.data ?? [];
  if (allColours.length > 0 && trials.some((item) => item.colourId === "")) {
    setTrials((current) =>
      current.map((item) =>
        item.colourId === "" ? { ...item, colourId: allColours[0].id } : item,
      ),
    );
  }

  const trial = trials.find((item) => item.id === activeId) ?? trials[0];
  const favouriteIds = user?.favouriteColourIds ?? [];
  const colours = filterColours(allColours, {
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

  const chooseColour = (colourId: string) => {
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
      [colourId, ...current.filter((id) => id !== colourId)].slice(0, PAINT_RECENT_MAX),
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

  const toggleFavourite = (id: string) => {
    setFavouriteError(null);
    toggleFavouriteMutation.mutate(
      { id, isFavourite: favouriteIds.includes(id) },
      { onError: () => setFavouriteError(PAINT_FAVOURITE_ERROR) },
    );
  };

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
    allColours,
    colours,
    isColoursLoading: coloursQuery.isPending,
    isColoursError: coloursQuery.isError,
    retryColours: () => void coloursQuery.refetch(),
    favouriteError,
    dismissFavouriteError: () => setFavouriteError(null),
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
