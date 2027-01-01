import type { SaveOptionRequest } from "@shared";
import { z } from "zod";

export const saveOptionDto = z
  .object({
    type: z.enum(["brand", "family", "category", "style"]),
    name: z
      .string()
      .trim()
      .min(1, "Name is required")
      .max(30, "Name can be up to 30 characters"),
    dotHex: z
      .string()
      .trim()
      .toUpperCase()
      .regex(/^#[0-9A-F]{6}$/, "Use a HEX like #A9C7C0")
      .optional(),
  })
  .refine(
    (dto) => (dto.type === "family") === Boolean(dto.dotHex),
    "Only a colour family has a dot colour, and it needs one",
  ) satisfies z.ZodType<SaveOptionRequest>;

export type SaveOptionDto = z.infer<typeof saveOptionDto>;
