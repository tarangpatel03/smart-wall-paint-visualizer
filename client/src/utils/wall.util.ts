import type { EraseStroke, Point, Wall, WallShape } from "@shared";

import {
  ERASE_TEST_WIDTH,
  WALL_MIN_NEW_SHARE,
  ZOOM_MAX,
  ZOOM_MIN,
} from "@/constants";
import type { Segment } from "@/types";
import { getWallMask, getWallShapes } from "./paintEngine.util";

const pluralise = (count: number, word: string) =>
  `${count} ${word}${count === 1 ? "" : "s"}`;

export const pointsToPath = (points: Point[], isClosed: boolean) => {
  if (points.length === 0) return "";
  const commands = points.map(
    (point, index) => `${index === 0 ? "M" : "L"}${point.x} ${point.y}`,
  );
  return `${commands.join(" ")}${isClosed ? " Z" : ""}`;
};

export const getWallSubtitle = (wall: Wall) => {
  const base = wall.parts?.length
    ? `Merged · ${pluralise(wall.parts.length + 1, "shape")}`
    : wall.kind === "segment"
      ? "Detected area"
      : wall.kind === "polygon"
        ? pluralise(wall.points.length, "point")
        : `Brush · ${pluralise(wall.strokes.length, "stroke")}`;
  return wall.isHidden ? `${base} · Hidden` : base;
};

export const getNextWallNo = (walls: Wall[]) =>
  walls.reduce((highest, wall) => Math.max(highest, wall.no), 0) + 1;

// Average of the wall's points, used to place its tag on the canvas.
export const getWallCentre = (wall: Wall): Point => {
  const all = wall.kind === "polygon" ? wall.points : wall.strokes.flat();
  if (all.length === 0) return { x: 50, y: 50 };
  const total = all.reduce(
    (sum, point) => ({ x: sum.x + point.x, y: sum.y + point.y }),
    { x: 0, y: 0 },
  );
  return { x: total.x / all.length, y: total.y / all.length };
};

export const isWallEmpty = (wall: Wall) =>
  wall.kind === "polygon"
    ? wall.points.length === 0
    : wall.strokes.length === 0;

// `target` with every shape of `source` added to it.
export const mergeWalls = (target: Wall, source: Wall): Wall => ({
  ...target,
  parts: [
    ...(target.parts ?? []),
    ...getWallShapes(source).map(
      ({ kind, points, strokes, brushSize, label, erased }) => ({
        kind,
        points,
        strokes,
        brushSize,
        label,
        erased,
      }),
    ),
  ],
});

// True when the visible walls already hold (nearly) everything `wall` would cover.
export const isAreaCovered = (
  wall: Wall,
  walls: Wall[],
  aspect: number,
  segments: Segment[],
) => {
  const width = ERASE_TEST_WIDTH;
  const height = Math.round(width * aspect);
  const taken = walls
    .filter((item) => !item.isHidden)
    .map((item) => getWallMask(item, width, height, segments));
  let total = 0;
  let fresh = 0;
  getWallMask(wall, width, height, segments).forEach((value, i) => {
    if (value <= 127) return;
    total += 1;
    if (!taken.some((mask) => mask[i] > 127)) fresh += 1;
  });
  return total > 0 && fresh / total <= WALL_MIN_NEW_SHARE;
};

// Adds an eraser drag to every visible wall it touches; the others come back unchanged.
// A wall with nothing left is dropped.
// `aspect` is the photo's height divided by its width.
export const eraseWalls = (
  walls: Wall[],
  stroke: Omit<EraseStroke, "strokeCount">,
  aspect: number,
  segments: Segment[],
) => {
  const width = ERASE_TEST_WIDTH;
  const height = Math.round(width * aspect);
  const area = getWallMask(
    {
      id: "",
      no: 0,
      name: "",
      kind: "brush",
      points: [],
      strokes: [stroke.points],
      brushSize: stroke.size,
      label: null,
      isHidden: false,
    },
    width,
    height,
  );
  // shortcut: the server takes 200 drags per shape; merge strokes if anyone gets there.
  const addDrag = <T extends WallShape>(shape: T): T => ({
    ...shape,
    erased: [
      ...(shape.erased ?? []),
      { ...stroke, strokeCount: shape.strokes.length },
    ],
  });
  return walls.flatMap((wall) => {
    if (wall.isHidden) return wall;
    const mask = getWallMask(wall, width, height, segments);
    if (!mask.some((value, i) => value > 0 && area[i] > 0)) return wall;
    const erased = { ...addDrag(wall), parts: wall.parts?.map(addDrag) };
    // Faint edge pixels do not keep a wall alive.
    return getWallMask(erased, width, height, segments).some(
      (value) => value > 127,
    )
      ? erased
      : [];
  });
};

export const clampZoom = (zoom: number) =>
  Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, zoom));

export const formatZoom = (zoom: number) => `${Math.round(zoom * 100)}%`;

// Frame with the photo's shape, so points in percent line up on any screen.
// Tall photos are kept to --photo-max-height, or 70% of the screen height without one.
export const getPhotoFrameStyle = (
  imageWidth: number,
  imageHeight: number,
) => ({
  aspectRatio: `${imageWidth} / ${imageHeight}`,
  width: `min(100%, var(--photo-max-height, 70vh) * ${imageWidth / imageHeight})`,
});
