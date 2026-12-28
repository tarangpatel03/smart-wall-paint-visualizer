import { Router } from "express";

import { requireAdmin, requireAuth } from "../../common/middleware/index.js";
import { overviewHandler } from "./activity.controller.js";

export const overviewRouter = Router();

overviewRouter.get("/", requireAuth, requireAdmin, overviewHandler);
