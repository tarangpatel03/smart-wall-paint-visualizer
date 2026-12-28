import { Router } from "express";

import { requireAdmin, requireAuth } from "../../common/middleware/index.js";
import {
  getSettingsHandler,
  saveSettingsHandler,
} from "./settings.controller.js";

export const settingsRouter = Router();

// Public: signed-out pages show the app name.
settingsRouter.get("/", getSettingsHandler);
settingsRouter.put("/", requireAuth, requireAdmin, saveSettingsHandler);
