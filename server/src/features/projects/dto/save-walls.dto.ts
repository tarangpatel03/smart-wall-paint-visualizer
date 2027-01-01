import { z } from "zod";

// Percent of the photo.
export const pointDto = z.object({
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
});

const wallShapeDto = z.object({
  kind: z.enum(["polygon", "brush", "segment"]),
  points: z.array(pointDto).max(200),
  strokes: z.array(z.array(pointDto).max(2000)).max(100),
  // Percent of the photo width.
  brushSize: z.number().positive().max(100),
  label: z.string().trim().min(1).max(40).nullable().default(null),
  erased: z
    .array(
      z.object({
        points: z.array(pointDto).min(1).max(2000),
        size: z.number().positive().max(100),
        strokeCount: z.number().int().min(0).max(100),
      }),
    )
    .max(200)
    .optional(),
});

const wallDto = wallShapeDto.extend({
  id: z.string().min(1).max(64),
  no: z.number().int().positive(),
  name: z.string().trim().min(1).max(30),
  isHidden: z.boolean(),
  parts: z.array(wallShapeDto).max(30).optional(),
});

export const saveWallsDto = z.object({
  walls: z.array(wallDto).max(30, "A project can have up to 30 walls"),
});

export type SaveWallsDto = z.infer<typeof saveWallsDto>;
