import { Router } from "express";

import { requireAdmin, requireAuth } from "../../common/middleware/index.js";
import {
  addFavouritePatternHandler,
  createPatternHandler,
  listAllPatternsHandler,
  listPatternsHandler,
  patternUploadSignatureHandler,
  removeFavouritePatternHandler,
  removePatternHandler,
  updatePatternHandler,
} from "./pattern.controller.js";

export const patternRouter = Router();

patternRouter.get("/", requireAuth, listPatternsHandler);
patternRouter.get("/all", requireAuth, requireAdmin, listAllPatternsHandler);
patternRouter.post(
  "/upload-signature",
  requireAuth,
  requireAdmin,
  patternUploadSignatureHandler,
);
patternRouter.post("/", requireAuth, requireAdmin, createPatternHandler);
patternRouter.put("/:id", requireAuth, requireAdmin, updatePatternHandler);
patternRouter.delete("/:id", requireAuth, requireAdmin, removePatternHandler);
patternRouter.put("/:id/favourite", requireAuth, addFavouritePatternHandler);
patternRouter.delete(
  "/:id/favourite",
  requireAuth,
  removeFavouritePatternHandler,
);
