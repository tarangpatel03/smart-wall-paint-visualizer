import { isValidObjectId } from "mongoose";
import { z } from "zod";

export const optionIdDto = z.object({
  id: z.string().refine(isValidObjectId, "Invalid option id"),
});

export type OptionIdDto = z.infer<typeof optionIdDto>;
