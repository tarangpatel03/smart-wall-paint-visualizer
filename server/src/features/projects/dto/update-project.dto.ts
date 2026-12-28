import { z } from "zod";

export const updateProjectDto = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Name is required")
      .max(60, "Project name can be up to 60 characters")
      .optional(),
    isFavourite: z.boolean().optional(),
  })
  .refine(
    (dto) => dto.name !== undefined || dto.isFavourite !== undefined,
    "Nothing to update",
  );

export type UpdateProjectDto = z.infer<typeof updateProjectDto>;
