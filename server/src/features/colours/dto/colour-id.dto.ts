import { isValidObjectId } from "mongoose";
import { z } from "zod";

export const colourIdDto = z.object({
  id: z.string().refine(isValidObjectId, "Invalid colour id"),
});

export type ColourIdDto = z.infer<typeof colourIdDto>;
