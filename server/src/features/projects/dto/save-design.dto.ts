import { isValidObjectId } from "mongoose";
import { z } from "zod";

import { imagePublicIdDto, imageUrlDto } from "./create-project.dto.js";

const colourIdDto = z.string().refine(isValidObjectId, "Invalid colour id");

const wallIdDto = z.string().regex(/^[\w-]{1,64}$/);

const wallSettingsDto = z.object({
  opacity: z.number().int().min(20).max(100),
  brightness: z.number().int().min(-20).max(20),
  finish: z.enum(["Matte", "Satin", "Gloss"]),
});

const trialDto = z.object({
  id: z.string().min(1).max(64),
  name: z.string().trim().min(1).max(30),
  colourId: colourIdDto,
  // Keys are wall ids.
  wallColourIds: z.record(wallIdDto, colourIdDto),
  isDualTone: z.boolean(),
  selectedWallId: z.string().max(64),
  ...wallSettingsDto.shape,
  wallSettings: z.record(wallIdDto, wallSettingsDto).optional(),
});

export const saveDesignDto = z
  .object({
    trials: z.array(trialDto).min(1).max(4, "A design can have up to 4 trials"),
    activeTrialId: z.string(),
    previewUrl: imageUrlDto,
    previewPublicId: imagePublicIdDto,
  })
  .refine(
    (dto) => dto.trials.some((trial) => trial.id === dto.activeTrialId),
    "Unknown active trial",
  )
  .refine(
    (dto) => dto.previewUrl.includes(dto.previewPublicId),
    "Invalid image",
  );

export type SaveDesignDto = z.infer<typeof saveDesignDto>;
