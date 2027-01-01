import { Router } from "express";

import { requireAuth } from "../../common/middleware/index.js";
import { listPatternsHandler } from "./pattern.controller.js";

export const patternRouter = Router();

patternRouter.get("/", requireAuth, listPatternsHandler);
