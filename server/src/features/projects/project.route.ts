import { Router } from "express";

import { requireAuth } from "../../common/middleware/index.js";
import {
  createProjectHandler,
  getProjectHandler,
  saveWallsHandler,
  uploadSignatureHandler,
} from "./project.controller.js";

export const projectRouter = Router();

projectRouter.post("/upload-signature", requireAuth, uploadSignatureHandler);
projectRouter.post("/", requireAuth, createProjectHandler);
projectRouter.get("/:id", requireAuth, getProjectHandler);
projectRouter.put("/:id/walls", requireAuth, saveWallsHandler);
