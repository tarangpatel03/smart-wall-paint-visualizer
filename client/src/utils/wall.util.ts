import type { Point, Wall } from "@shared";

import { ZOOM_MAX, ZOOM_MIN } from "@/constants";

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
  const base =
    wall.kind === "segment"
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

export const clampZoom = (zoom: number) =>
  Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, zoom));

export const formatZoom = (zoom: number) => `${Math.round(zoom * 100)}%`;

// Frame with the photo's shape, so points in percent line up on any screen.
// Tall photos are kept to 70% of the screen height.
export const getPhotoFrameStyle = (imageWidth: number, imageHeight: number) => ({
  aspectRatio: `${imageWidth} / ${imageHeight}`,
  width: `min(100%, ${(70 * imageWidth) / imageHeight}vh)`,
});
