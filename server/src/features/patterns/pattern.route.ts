import { Router } from "express";

import { requireAuth } from "../../common/middleware/index.js";
import {
  addFavouritePatternHandler,
  listPatternsHandler,
  removeFavouritePatternHandler,
} from "./pattern.controller.js";

export const patternRouter = Router();

patternRouter.get("/", requireAuth, listPatternsHandler);
patternRouter.put("/:id/favourite", requireAuth, addFavouritePatternHandler);
patternRouter.delete(
  "/:id/favourite",
  requireAuth,
  removeFavouritePatternHandler,
);
