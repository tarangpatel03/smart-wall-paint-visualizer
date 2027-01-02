import { useEffect, useState } from "react";
import type { Point, Wall } from "@shared";

import { useProject, useSaveProjectWalls, useSegmentation } from "@/api";
import {
  BRUSH_SIZE_DEFAULT,
  MIN_POLYGON_POINTS,
  TOAST_DURATION_MS,
  WALL_COVERED_MESSAGE,
  WALL_NAME_MAX_LENGTH,
} from "@/constants";
import type { Segment, WallTool } from "@/types";
import {
  eraseWalls,
  getNextWallNo,
  getWallShapes,
  isAreaCovered,
  mergeWalls,
} from "@/utils";
import { useCanvasView } from "./useCanvasView";

interface UndoState {
  message: string;
  walls: Wall[];
  selectedId: string | null;
}

// Stable empty list, so canvas effects do not rerun every render before segments arrive.
const NO_SEGMENTS: Segment[] = [];

// Walls of one project: loaded from the server, edited here, saved on Continue.
export const useWallSelection = (projectId: string) => {
  const project = useProject(projectId);
  const saveWalls = useSaveProjectWalls();
  const [walls, setWalls] = useState<Wall[]>([]);
  const [loadedId, setLoadedId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tool, setTool] = useState<WallTool>("polygon");
  const [draft, setDraft] = useState<Point[]>([]);
  const [brushSize, setBrushSize] = useState(BRUSH_SIZE_DEFAULT);
  const { view, zoomIn, zoomOut, fitView, panBy } = useCanvasView();
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [isClearOpen, setIsClearOpen] = useState(false);
  const [undoState, setUndoState] = useState<UndoState | null>(null);
  const segmentation = useSegmentation(project.data?.imageUrl);
  const segments = segmentation.data ?? NO_SEGMENTS;
  const [showAreas, setShowAreas] = useState(false);
  const [isPhotoMissing, setIsPhotoMissing] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  // The area waiting for a second one to be merged into it.
  const [mergingId, setMergingId] = useState<string | null>(null);
  const mergingWall = walls.find((wall) => wall.id === mergingId);

  useEffect(() => {
    if (!undoState) return;
    const timer = window.setTimeout(
      () => setUndoState(null),
      TOAST_DURATION_MS,
    );
    return () => window.clearTimeout(timer);
  }, [undoState]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), TOAST_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [notice]);

  // Start from the saved walls once; later refetches must not overwrite edits.
  if (project.data && project.data.id !== loadedId) {
    setLoadedId(project.data.id);
    setWalls(project.data.walls);
  }

  const nextWallNo = getNextWallNo(walls);
  const canContinue = walls.some((wall) => !wall.isHidden);
  const isDetectedSelected = walls.some(
    (wall) =>
      wall.id === selectedId &&
      getWallShapes(wall).some((shape) => shape.kind === "segment"),
  );

  const updateWall = (id: string, changes: Partial<Wall>) =>
    setWalls((current) =>
      current.map((wall) => (wall.id === id ? { ...wall, ...changes } : wall)),
    );

  const addWall = (
    wall: Omit<Wall, "id" | "no" | "name" | "label" | "isHidden">,
    label: string | null = null,
  ) => {
    const created: Wall = {
      ...wall,
      label,
      id: `wall-${nextWallNo}-${Date.now()}`,
      no: nextWallNo,
      name: `Section ${nextWallNo}`,
      isHidden: false,
    };
    const aspect = project.data
      ? project.data.imageHeight / project.data.imageWidth
      : 1;
    if (isAreaCovered(created, walls, aspect, segments)) {
      setUndoState(null);
      setNotice(WALL_COVERED_MESSAGE);
      return;
    }
    setNotice(null);
    setMergingId(null);
    setWalls((current) => [...current, created]);
    setSelectedId(created.id);
  };

  const rememberForUndo = (message: string) => {
    setNotice(null);
    setMergingId(null);
    setUndoState({ message, walls, selectedId });
  };

  const chooseTool = (next: WallTool) => {
    setMergingId(null);
    setTool(next);
    setDraft([]);
  };

  // Next drawing starts a new wall instead of adding to the selected one.
  const startNewWall = () => {
    setMergingId(null);
    setSelectedId(null);
    setDraft([]);
    setTool((current) =>
      current === "polygon" || current === "brush" ? current : "polygon",
    );
  };

  // While merging, choosing another area adds it to the waiting one.
  const selectWall = (id: string) => {
    const source = walls.find((wall) => wall.id === id);
    setDraft([]);
    if (mergingWall && source && source.id !== mergingWall.id) {
      rememberForUndo(`${source.name} merged into ${mergingWall.name}`);
      setWalls((current) =>
        current
          .filter((wall) => wall.id !== source.id)
          .map((wall) =>
            wall.id === mergingWall.id ? mergeWalls(wall, source) : wall,
          ),
      );
      setSelectedId(mergingWall.id);
      return;
    }
    setMergingId(null);
    setSelectedId(id);
  };

  const startMerge = (id: string) => {
    setMergingId(id);
    setSelectedId(id);
    setDraft([]);
  };

  const cancelMerge = () => setMergingId(null);

  const addDraftPoint = (point: Point) => {
    setMergingId(null);
    setDraft((current) => [...current, point]);
  };

  const cancelDraft = () => setDraft([]);

  const closeDraft = () => {
    if (draft.length < MIN_POLYGON_POINTS) return;
    addWall({ kind: "polygon", points: draft, strokes: [], brushSize });
    setDraft([]);
  };

  // Adds a finished brush stroke to the selected brush wall, or starts a new brush wall
  // with the given width in percent of the photo width.
  const addStroke = (stroke: Point[], sizePercent: number) => {
    if (stroke.length === 0) return;
    setMergingId(null);
    const selected = walls.find((wall) => wall.id === selectedId);
    if (selected && selected.kind === "brush") {
      updateWall(selected.id, { strokes: [...selected.strokes, stroke] });
      return;
    }
    addWall({
      kind: "brush",
      points: [],
      strokes: [stroke],
      brushSize: sizePercent,
    });
  };

  // Rubs the dragged area out of every visible wall under it.
  const eraseStroke = (points: Point[], size: number) => {
    if (!project.data || points.length === 0) return;
    const next = eraseWalls(
      walls,
      { points, size },
      project.data.imageHeight / project.data.imageWidth,
      segments,
    );
    // A shorter list means a wall was erased away.
    if (
      next.length === walls.length &&
      next.every((wall, index) => wall === walls[index])
    )
      return;
    rememberForUndo("Area erased");
    setWalls(next);
  };

  const movePoint = (id: string, index: number, point: Point) => {
    const wall = walls.find((item) => item.id === id);
    if (!wall) return;
    updateWall(id, {
      points: wall.points.map((existing, i) =>
        i === index ? point : existing,
      ),
    });
  };

  // Adds a corner after the given index, used when an edge handle is tapped.
  const insertPoint = (id: string, afterIndex: number, point: Point) => {
    const wall = walls.find((item) => item.id === id);
    if (!wall) return;
    const points = [
      ...wall.points.slice(0, afterIndex + 1),
      point,
      ...wall.points.slice(afterIndex + 1),
    ];
    updateWall(id, { points });
  };

  const toggleHidden = (id: string) => {
    const wall = walls.find((item) => item.id === id);
    if (wall) updateWall(id, { isHidden: !wall.isHidden });
  };

  const startRename = (id: string) => setRenamingId(id);

  const finishRename = (id: string, name: string) => {
    const trimmed = name.trim().slice(0, WALL_NAME_MAX_LENGTH);
    if (trimmed) updateWall(id, { name: trimmed });
    setRenamingId(null);
  };

  const deleteWall = (id: string) => {
    const wall = walls.find((item) => item.id === id);
    if (!wall) return;
    rememberForUndo(`${wall.name} removed`);
    setWalls((current) => current.filter((item) => item.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  // Adds the whole detected area of a class as a wall, or removes it (with Undo).
  const toggleSegmentWall = (label: string) => {
    const existing = walls.find((wall) =>
      getWallShapes(wall).some(
        (shape) => shape.kind === "segment" && shape.label === label,
      ),
    );
    if (existing) {
      deleteWall(existing.id);
      return;
    }
    addWall({ kind: "segment", points: [], strokes: [], brushSize }, label);
  };

  const toggleShowAreas = () => setShowAreas((current) => !current);

  const openClear = () => setIsClearOpen(true);

  const closeClear = () => setIsClearOpen(false);

  const clearAll = () => {
    rememberForUndo("All sections cleared");
    setWalls([]);
    setSelectedId(null);
    setDraft([]);
    setIsClearOpen(false);
  };

  const undo = () => {
    if (!undoState) return;
    setWalls(undoState.walls);
    setSelectedId(undoState.selectedId);
    setUndoState(null);
  };

  const dismissUndo = () => setUndoState(null);

  // Called by Continue: saves every wall (hidden ones too) and calls onSaved.
  const saveAndContinue = (onSaved: () => void) => {
    if (!canContinue || saveWalls.isPending) return;
    saveWalls.mutate({ id: projectId, walls }, { onSuccess: onSaved });
  };

  return {
    project: project.data,
    isLoading: project.isPending,
    isError: project.isError,
    retry: () => void project.refetch(),
    isSaving: saveWalls.isPending,
    hasSaveError: saveWalls.isError,
    segments,
    isSegmenting: segmentation.isPending && !!project.data,
    isSegmentError: segmentation.isError,
    segmentProgress: segmentation.progress,
    retrySegments: () => void segmentation.refetch(),
    isPhotoMissing,
    markPhotoMissing: () => setIsPhotoMissing(true),
    retryPhoto: () => {
      setIsPhotoMissing(false);
      if (segmentation.isError) void segmentation.refetch();
    },
    showAreas,
    notice,
    dismissNotice: () => setNotice(null),
    walls,
    selectedId,
    isDetectedSelected,
    tool,
    draft,
    brushSize,
    view,
    renamingId,
    isClearOpen,
    undoMessage: undoState?.message ?? null,
    nextWallNo,
    canContinue,
    chooseTool,
    setBrushSize,
    startNewWall,
    selectWall,
    mergingWall,
    startMerge,
    cancelMerge,
    addDraftPoint,
    cancelDraft,
    closeDraft,
    addStroke,
    eraseStroke,
    movePoint,
    insertPoint,
    toggleHidden,
    startRename,
    finishRename,
    deleteWall,
    toggleSegmentWall,
    toggleShowAreas,
    openClear,
    closeClear,
    clearAll,
    undo,
    dismissUndo,
    zoomIn,
    zoomOut,
    fitView,
    panBy,
    saveAndContinue,
  };
};
