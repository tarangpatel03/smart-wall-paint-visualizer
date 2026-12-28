import { Router } from "express";

import { requireAdmin, requireAuth } from "../../common/middleware/index.js";
import {
  createProjectHandler,
  deleteProjectHandler,
  duplicateProjectHandler,
  getProjectHandler,
  listAllDesignsHandler,
  listProjectsHandler,
  saveDesignHandler,
  saveWallsHandler,
  updateProjectHandler,
  uploadSignatureHandler,
} from "./project.controller.js";

export const projectRouter = Router();

projectRouter.post("/upload-signature", requireAuth, uploadSignatureHandler);
projectRouter.post("/", requireAuth, createProjectHandler);
// Before "/:id", which would match it too.
projectRouter.get("/all", requireAuth, requireAdmin, listAllDesignsHandler);
projectRouter.get("/:id", requireAuth, getProjectHandler);
projectRouter.put("/:id/walls", requireAuth, saveWallsHandler);
projectRouter.put("/:id/design", requireAuth, saveDesignHandler);
projectRouter.get("/", requireAuth, listProjectsHandler);
projectRouter.patch("/:id", requireAuth, updateProjectHandler);
projectRouter.post("/:id/duplicate", requireAuth, duplicateProjectHandler);
projectRouter.delete("/:id", requireAuth, deleteProjectHandler);
