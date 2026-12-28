import type { AppSettings } from "@shared";
import { z } from "zod";

export const saveSettingsDto = z.object({
  appName: z
    .string()
    .trim()
    .min(1, "App name is required")
    .max(40, "App name can be up to 40 characters"),
  maxUploadMb: z
    .number()
    .int("Upload size must be a whole number")
    .min(1, "Upload size must be at least 1 MB")
    .max(10, "Upload size can be up to 10 MB"),
  allowedTypes: z
    .array(z.enum(["jpg", "png", "webp"]))
    .min(1, "Choose at least one file type")
    .max(3),
  defaultFinish: z.enum(["Matte", "Satin", "Gloss"]),
}) satisfies z.ZodType<AppSettings>;

export type SaveSettingsDto = z.infer<typeof saveSettingsDto>;
