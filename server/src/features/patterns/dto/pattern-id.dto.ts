import { isValidObjectId } from "mongoose";
import { z } from "zod";

export const patternIdDto = z.object({
  id: z.string().refine(isValidObjectId, "Invalid pattern id"),
});

export type PatternIdDto = z.infer<typeof patternIdDto>;
