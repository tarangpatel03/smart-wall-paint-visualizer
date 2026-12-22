import { Router } from "express";

import { requireAuth } from "../../common/middleware/index.js";
import {
  addFavouriteHandler,
  listColoursHandler,
  removeFavouriteHandler,
} from "./colour.controller.js";

export const colourRouter = Router();

colourRouter.get("/", requireAuth, listColoursHandler);
colourRouter.put("/:id/favourite", requireAuth, addFavouriteHandler);
colourRouter.delete("/:id/favourite", requireAuth, removeFavouriteHandler);
