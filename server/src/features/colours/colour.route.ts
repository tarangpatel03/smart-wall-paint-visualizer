import { Router } from "express";

import { requireAdmin, requireAuth } from "../../common/middleware/index.js";
import {
  addFavouriteHandler,
  createColourHandler,
  listAllColoursHandler,
  listColoursHandler,
  removeColourHandler,
  removeFavouriteHandler,
  updateColourHandler,
} from "./colour.controller.js";

export const colourRouter = Router();

colourRouter.get("/", requireAuth, listColoursHandler);
colourRouter.get("/all", requireAuth, requireAdmin, listAllColoursHandler);
colourRouter.post("/", requireAuth, requireAdmin, createColourHandler);
colourRouter.put("/:id", requireAuth, requireAdmin, updateColourHandler);
colourRouter.delete("/:id", requireAuth, requireAdmin, removeColourHandler);
colourRouter.put("/:id/favourite", requireAuth, addFavouriteHandler);
colourRouter.delete("/:id/favourite", requireAuth, removeFavouriteHandler);
