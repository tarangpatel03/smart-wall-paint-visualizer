import type { SavePatternRequest } from "@shared";
import { z } from "zod";

import { env } from "../../../common/config/index.js";
import { PATTERN_FOLDER } from "../pattern.service.js";

const CLOUDINARY_IMAGE_PREFIX = `https://res.cloudinary.com/${env.CLOUDINARY_CLOUD_NAME}/image/upload/`;

export const savePatternDto = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Name is required")
      .max(60, "Name can be up to 60 characters"),
    description: z
      .string()
      .trim()
      .min(1, "Description is required")
      .max(200, "Description can be up to 200 characters"),
    kind: z.enum(["motif", "wallpaper"]),
    style: z.enum([
      "Floral",
      "Geometric",
      "Stripes",
      "Texture",
      "Damask",
      "Kids",
    ]),
    // The service only keeps a URL without an id when it is the stored one.
    imageUrl: z.string().min(1, "Image is required").max(500),
    imagePublicId: z
      .string()
      .startsWith(`${PATTERN_FOLDER}/`, "Invalid image")
      .optional(),
    status: z.enum(["Active", "Draft", "Hidden"]),
  })
  .refine(
    (dto) =>
      !dto.imagePublicId ||
      (dto.imageUrl.startsWith(CLOUDINARY_IMAGE_PREFIX) &&
        dto.imageUrl.includes(dto.imagePublicId)),
    "Invalid image",
  ) satisfies z.ZodType<SavePatternRequest>;

export type SavePatternDto = z.infer<typeof savePatternDto>;
