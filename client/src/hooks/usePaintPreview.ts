import { useEffect, useMemo, useRef, useState } from "react";
import type { PaintTrial, Wall, WallPattern, WallSettings } from "@shared";
import {
  useAuth,
  useColours,
  usePatterns,
  useProject,
  useSaveDesign,
  useSegmentation,
  useSettings,
  useSavingFavouriteIds,
  useSavingFavouritePatternIds,
  useToggleFavouriteColour,
  useToggleFavouritePattern,
} from "@/api";
import {
  BRAND_ALL,
  createTrial,
  MAX_TRIALS,
  PAINT_FAVOURITE_ERROR,
  PATTERN_STYLE_ALL,
  TOAST_DURATION_MS,
} from "@/constants";
import type { ColourListFilter, CompareMode, PaintStatus } from "@/types";
import {
  canvasToFile,
  createWallPattern,
  downloadFile,
  filterColours,
  filterPatterns,
  getDefaultCorners,
  getWallColour,
  getWallSettings,
  getWallShapes,
  restoreTrials,
  toFileName,
} from "@/utils";
import { useCanvasView } from "./useCanvasView";

// Preview state of one project: saved trials are loaded once, then edited here until Save.
export const usePaintPreview = (projectId: string) => {
  const project = useProject(projectId);
  const settings = useSettings();
  const coloursQuery = useColours();
  const { user } = useAuth();
  const toggleFavouriteMutation = useToggleFavouriteColour();
  const savingFavouriteIds = useSavingFavouriteIds();
  const patternsQuery = usePatterns();
  const toggleFavouritePatternMutation = useToggleFavouritePattern();
  const savingFavouritePatternIds = useSavingFavouritePatternIds();
  const [patternStyle, setPatternStyle] = useState<string>(PATTERN_STYLE_ALL);
  const [patternList, setPatternList] = useState<ColourListFilter>("all");
  const saveDesign = useSaveDesign();
  // Saving keeps the same walls array, so the photo is not analysed again.
  const projectWalls = project.data?.walls;
  const walls = useMemo(
    () => projectWalls?.filter((wall) => !wall.isHidden) ?? [],
    [projectWalls],
  );
  // The same cached analysis the canvas uses, for placing patterns on detected areas.
  const needsSegments = walls.some((wall) =>
    getWallShapes(wall).some((shape) => shape.kind === "segment"),
  );
  const segments = useSegmentation(
    needsSegments ? project.data?.imageUrl : undefined,
  ).data;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPainted, setIsPainted] = useState(false);
  const [loadedId, setLoadedId] = useState<string | null>(null);
  // Counts edits, so changes made while saving stay unsaved.
  const revisionRef = useRef(0);
  const [trials, setTrials] = useState<PaintTrial[]>([createTrial(1, "", "")]);
  const [activeId, setActiveId] = useState(trials[0].id);
  const [compareMode, setCompareMode] = useState<CompareMode>("after");
  const { view, zoomIn, zoomOut, fitView, panBy } = useCanvasView();
  const [isPanning, setIsPanning] = useState(false);
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState(BRAND_ALL);
  const [list, setList] = useState<ColourListFilter>("all");
  const [favouriteError, setFavouriteError] = useState<string | null>(null);
  const [status, setStatus] = useState<PaintStatus>("idle");
  const [hasChanges, setHasChanges] = useState(false);

  // "Saving…" stays until the save ends.
  useEffect(() => {
    if (status === "idle" || status === "saving") return;
    const timer = window.setTimeout(() => setStatus("idle"), TOAST_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [status]);

  useEffect(() => {
    if (!favouriteError) return;
    const timer = window.setTimeout(
      () => setFavouriteError(null),
      TOAST_DURATION_MS,
    );
    return () => window.clearTimeout(timer);
  }, [favouriteError]);

  // Start from the saved trials once; a save's refreshed project must not overwrite edits.
  // Waits for the settings, which hold the finish of a new design.
  if (project.data && !settings.isPending && project.data.id !== loadedId) {
    setLoadedId(project.data.id);
    if (project.data.trials.length > 0) {
      setTrials(restoreTrials(project.data.trials, project.data.walls));
      setActiveId(project.data.activeTrialId);
    } else if (settings.data) {
      const finish = settings.data.defaultFinish;
      setTrials((current) => current.map((item) => ({ ...item, finish })));
    }
  }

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

  // Hidden colours still paint designs that use them, but cannot be picked.
  const allColours = coloursQuery.data ?? [];
  const activeColours = allColours.filter(
    (colour) => colour.status === "Active",
  );

  const trial = trials.find((item) => item.id === activeId) ?? trials[0];
  const favouriteIds = user?.favouriteColourIds ?? [];
  const colours = filterColours(activeColours, {
    search,
    brand,
    list,
    favouriteIds,
  });
  const hasFilters = search !== "" || brand !== BRAND_ALL || list !== "all";
  const allPatterns = patternsQuery.data ?? [];
  const favouritePatternIds = user?.favouritePatternIds ?? [];
  const patterns = filterPatterns(allPatterns, {
    style: patternStyle,
    list: patternList,
    favouriteIds: favouritePatternIds,
  });

  // A running save keeps its status, so Save stays disabled.
  const dismissStatus = () =>
    setStatus((current) => (current === "saving" ? current : "idle"));

  const markChanged = () => {
    revisionRef.current += 1;
    setHasChanges(true);
    dismissStatus();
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
        wallColourIds: trial.wallColourIds,
        wallSettings: trial.wallSettings,
        wallPatterns: trial.wallPatterns,
      },
    ]);
    setActiveId(created.id);
    markChanged();
  };

  const chooseColour = (colourId: string) => {
    // Every wall gets an entry, so the Dashboard lists all the colours in use.
    updateTrial({
      wallColourIds: {
        ...Object.fromEntries(walls.map((wall) => [wall.id, trial.colourId])),
        ...trial.wallColourIds,
        [trial.selectedWallId]: colourId,
      },
    });
  };

  // Opacity, finish and brightness of the open wall only.
  const changeWallSettings = (changes: Partial<WallSettings>) =>
    updateTrial({
      wallSettings: {
        ...trial.wallSettings,
        [trial.selectedWallId]: {
          ...getWallSettings(trial, trial.selectedWallId),
          ...changes,
        },
      },
    });

  const toggleFavourite = (id: string) => {
    setFavouriteError(null);
    toggleFavouriteMutation.mutate(
      { id, isFavourite: favouriteIds.includes(id) },
      { onError: () => setFavouriteError(PAINT_FAVOURITE_ERROR) },
    );
  };

  const getStartCorners = (wall: Wall) =>
    getDefaultCorners(
      wall,
      segments,
      project.data ? project.data.imageHeight / project.data.imageWidth : 1,
    );

  const choosePattern = (patternId: string) => {
    const pattern = allPatterns.find((item) => item.id === patternId);
    const wall = walls.find((item) => item.id === trial.selectedWallId);
    const colour = getWallColour(allColours, trial, trial.selectedWallId);
    // A motif needs the colours to pick its print colour.
    if (!pattern || !wall || !colour) return;
    updateTrial({
      wallPatterns: {
        ...trial.wallPatterns,
        [wall.id]: createWallPattern(
          pattern,
          getStartCorners(wall),
          trial.wallPatterns?.[wall.id],
          activeColours,
          colour.hex,
        ),
      },
    });
  };

  const removePattern = () => {
    const { [trial.selectedWallId]: _removed, ...wallPatterns } =
      trial.wallPatterns ?? {};
    updateTrial({ wallPatterns });
  };

  // Colour, size or rotation of the open wall's pattern.
  const changePattern = (changes: Partial<WallPattern>) => {
    const current = trial.wallPatterns?.[trial.selectedWallId];
    if (!current) return;
    updateTrial({
      wallPatterns: {
        ...trial.wallPatterns,
        [trial.selectedWallId]: { ...current, ...changes },
      },
    });
  };

  const resetCorners = () => {
    const wall = walls.find((item) => item.id === trial.selectedWallId);
    if (wall) changePattern({ corners: getStartCorners(wall) });
  };

  const toggleFavouritePattern = (id: string) => {
    setFavouriteError(null);
    toggleFavouritePatternMutation.mutate(
      { id, isFavourite: favouritePatternIds.includes(id) },
      { onError: () => setFavouriteError(PAINT_FAVOURITE_ERROR) },
    );
  };

  const clearPatternFilters = () => {
    setPatternStyle(PATTERN_STYLE_ALL);
    setPatternList("all");
  };

  const clearFilters = () => {
    setSearch("");
    setBrand(BRAND_ALL);
    setList("all");
  };

  // Tells whether the design was saved.
  const save = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return false;
    setStatus("saving");
    const revision = revisionRef.current;
    try {
      await saveDesign.mutateAsync({
        id: projectId,
        file: await canvasToFile(canvas, "design.jpg", "image/jpeg"),
        trials,
        activeTrialId: trial.id,
      });
    } catch {
      setStatus("saveFailed");
      return false;
    }
    const isUpToDate = revision === revisionRef.current;
    setHasChanges(!isUpToDate);
    setStatus(isUpToDate ? "saved" : "idle");
    return true;
  };

  const download = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const name = `${toFileName(project.data?.name ?? "", trial.name)}.png`;
      downloadFile(await canvasToFile(canvas, name, "image/png"));
      setStatus("downloaded");
    } catch {
      setStatus("downloadFailed");
    }
  };

  return {
    project: project.data,
    walls,
    canvasRef,
    setIsPainted,
    isReady: isPainted && allColours.length > 0,
    isProjectLoading: project.isPending || settings.isPending,
    isProjectError: project.isError,
    retryProject: () => void project.refetch(),
    trials,
    trial,
    compareMode,
    view,
    isPanning,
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
    savingFavouriteIds,
    allPatterns,
    patterns,
    isPatternsLoading: patternsQuery.isPending,
    isPatternsError: patternsQuery.isLoadingError,
    retryPatterns: () => void patternsQuery.refetch(),
    patternStyle,
    patternList,
    hasPatternFilters:
      patternStyle !== PATTERN_STYLE_ALL || patternList !== "all",
    favouritePatternIds,
    savingFavouritePatternIds,
    setPatternStyle,
    setPatternList,
    choosePattern,
    removePattern,
    changePattern,
    resetCorners,
    toggleFavouritePattern,
    clearPatternFilters,
    status,
    hasChanges,
    // Only a save stores trials, and it updates the cached project.
    isSaved: (project.data?.trials.length ?? 0) > 0,
    setActiveId,
    setCompareMode,
    setSearch,
    setBrand,
    setList,
    addTrial,
    chooseColour,
    changeWallSettings,
    toggleFavourite,
    clearFilters,
    save,
    download,
    zoomIn,
    zoomOut,
    fitView,
    panBy,
    togglePan: () => setIsPanning((current) => !current),
    selectWall: (selectedWallId: string) => updateTrial({ selectedWallId }),
    dismissStatus,
  };
};

export type PaintController = ReturnType<typeof usePaintPreview>;
