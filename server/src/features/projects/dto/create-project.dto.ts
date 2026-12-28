import { z } from "zod";

import { env } from "../../../common/config/index.js";
import { UPLOAD_FOLDER } from "../project.service.js";

const CLOUDINARY_IMAGE_PREFIX = `https://res.cloudinary.com/${env.CLOUDINARY_CLOUD_NAME}/image/upload/`;

// Pictures must come from our own signed upload folder.
export const imageUrlDto = z
  .string()
  .startsWith(CLOUDINARY_IMAGE_PREFIX, "Invalid image");

export const imagePublicIdDto = z
  .string()
  .startsWith(`${UPLOAD_FOLDER}/`, "Invalid image");

export const createProjectDto = z
  .object({
    name: z
      .string()
      .trim()
      .max(60, "Project name can be up to 60 characters")
      .optional()
      .transform((name) => name || "Untitled room"),
    imageUrl: imageUrlDto,
    imagePublicId: imagePublicIdDto,
    imageWidth: z.number().int().positive(),
    imageHeight: z.number().int().positive(),
  })
  .refine((dto) => dto.imageUrl.includes(dto.imagePublicId), "Invalid image");

export type CreateProjectDto = z.infer<typeof createProjectDto>;
