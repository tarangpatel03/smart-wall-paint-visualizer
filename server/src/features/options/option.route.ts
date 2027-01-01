import { Router } from "express";

import { requireAdmin, requireAuth } from "../../common/middleware/index.js";
import {
  createOptionHandler,
  listOptionsHandler,
  removeOptionHandler,
  updateOptionHandler,
} from "./option.controller.js";

export const optionRouter = Router();

optionRouter.get("/", requireAuth, listOptionsHandler);
optionRouter.post("/", requireAuth, requireAdmin, createOptionHandler);
optionRouter.put("/:id", requireAuth, requireAdmin, updateOptionHandler);
optionRouter.delete("/:id", requireAuth, requireAdmin, removeOptionHandler);
