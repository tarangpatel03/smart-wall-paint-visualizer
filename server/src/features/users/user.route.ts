import { Router } from "express";

import { requireAdmin, requireAuth } from "../../common/middleware/index.js";
import { listUsersHandler } from "./user.controller.js";

export const userRouter = Router();

userRouter.get("/", requireAuth, requireAdmin, listUsersHandler);
