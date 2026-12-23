import { isValidObjectId } from "mongoose";
import { z } from "zod";

export const projectIdDto = z.object({
  id: z.string().refine(isValidObjectId, "Invalid project id"),
});

export type ProjectIdDto = z.infer<typeof projectIdDto>;
