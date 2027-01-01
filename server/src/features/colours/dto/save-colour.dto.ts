import type { SaveColourRequest } from "@shared";
import { z } from "zod";

export const saveColourDto = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(60, "Name can be up to 60 characters"),
  code: z
    .string()
    .trim()
    .min(1, "Brand code is required")
    .max(20, "Brand code can be up to 20 characters"),
  hex: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^#[0-9A-F]{6}$/, "Use a HEX like #A9C7C0"),
  // The service checks these against the stored lists.
  brand: z.string().min(1, "Brand is required"),
  family: z.string().min(1, "Colour family is required"),
  categories: z.array(z.string().min(1)).max(50),
  finishes: z
    .array(z.enum(["Matte", "Satin", "Gloss"]))
    .min(1, "Choose at least one finish")
    .max(3),
  status: z.enum(["Active", "Draft", "Hidden"]),
}) satisfies z.ZodType<SaveColourRequest>;

export type SaveColourDto = z.infer<typeof saveColourDto>;
