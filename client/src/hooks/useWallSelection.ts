import { useState } from "react";
import type { Point, Wall } from "@shared";

import { useProject, useSaveProjectWalls } from "@/api";
import {
  BRUSH_SIZE_DEFAULT,
  MIN_POLYGON_POINTS,
  WALL_NAME_MAX_LENGTH,
  ZOOM_MIN,
  ZOOM_STEP,
} from "@/constants";
import type { ViewState, WallTool } from "@/types";
import { clampZoom, getNextWallNo } from "@/utils";

interface UndoState {
  message: string;
  walls: Wall[];
  selectedId: string | null;
}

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

const isNear = (a: Point, b: Point, radius: number) =>
  Math.hypot(a.x - b.x, a.y - b.y) <= radius;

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
  const [view, setView] = useState<ViewState>(INITIAL_VIEW);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [isClearOpen, setIsClearOpen] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [undoState, setUndoState] = useState<UndoState | null>(null);

  // Start from the saved walls once; later refetches must not overwrite edits.
  if (project.data && project.data.id !== loadedId) {
    setLoadedId(project.data.id);
    setWalls(project.data.walls);
  }

  const nextWallNo = getNextWallNo(walls);
  const canContinue = walls.some((wall) => !wall.isHidden);

  const updateWall = (id: string, changes: Partial<Wall>) =>
    setWalls((current) =>
      current.map((wall) => (wall.id === id ? { ...wall, ...changes } : wall)),
    );

  const addWall = (wall: Omit<Wall, "id" | "no" | "name" | "isHidden">) => {
    const created: Wall = {
      ...wall,
      id: `wall-${nextWallNo}-${Date.now()}`,
      no: nextWallNo,
      name: `Wall ${nextWallNo}`,
      isHidden: false,
    };
    setWalls((current) => [...current, created]);
    setSelectedId(created.id);
    setShowWarning(false);
  };

  const rememberForUndo = (message: string) =>
    setUndoState({ message, walls, selectedId });

  const chooseTool = (next: WallTool) => {
    setTool(next);
    setDraft([]);
  };

  // Next drawing starts a new wall instead of adding to the selected one.
  const startNewWall = () => {
    setSelectedId(null);
    setDraft([]);
    setTool((current) =>
      current === "polygon" || current === "brush" ? current : "polygon",
    );
  };

  const selectWall = (id: string) => {
    setSelectedId(id);
    setDraft([]);
  };

  const addDraftPoint = (point: Point) =>
    setDraft((current) => [...current, point]);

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

  // Removes strokes of the selected brush wall that the eraser touches.
  const eraseAt = (point: Point, radius: number) => {
    const selected = walls.find((wall) => wall.id === selectedId);
    if (!selected || selected.kind !== "brush") return;
    const strokes = selected.strokes.filter(
      (stroke) => !stroke.some((p) => isNear(p, point, radius)),
    );
    if (strokes.length !== selected.strokes.length)
      updateWall(selected.id, { strokes });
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

  const openClear = () => setIsClearOpen(true);

  const closeClear = () => setIsClearOpen(false);

  const clearAll = () => {
    rememberForUndo("All walls cleared");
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

  const zoomIn = () =>
    setView((current) =>
      clampView({ ...current, zoom: clampZoom(current.zoom + ZOOM_STEP) }),
    );

  const zoomOut = () =>
    setView((current) =>
      clampView({ ...current, zoom: clampZoom(current.zoom - ZOOM_STEP) }),
    );

  const fitView = () => setView(INITIAL_VIEW);

  const panBy = (dx: number, dy: number) =>
    setView((current) =>
      clampView({
        ...current,
        panX: current.panX + dx,
        panY: current.panY + dy,
      }),
    );

  // Called by Continue. Shows the warning when no wall is ready, else saves every wall
  // (hidden ones too) and calls onSaved.
  const saveAndContinue = (onSaved: () => void) => {
    setShowWarning(!canContinue);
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
    walls,
    selectedId,
    tool,
    draft,
    brushSize,
    view,
    renamingId,
    isClearOpen,
    showWarning,
    undoMessage: undoState?.message ?? null,
    nextWallNo,
    canContinue,
    chooseTool,
    setBrushSize,
    startNewWall,
    selectWall,
    addDraftPoint,
    cancelDraft,
    closeDraft,
    addStroke,
    eraseAt,
    movePoint,
    insertPoint,
    toggleHidden,
    startRename,
    finishRename,
    deleteWall,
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
