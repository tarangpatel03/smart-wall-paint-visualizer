import type { RequestHandler } from "express";

import { sendResponse } from "../../common/utils/index.js";
import {
  createProjectDto,
  projectIdDto,
  saveDesignDto,
  saveWallsDto,
  updateProjectDto,
} from "./dto/index.js";
import {
  createProject,
  createUploadSignature,
  deleteProject,
  duplicateProject,
  getProject,
  listAllDesigns,
  listProjects,
  saveDesign,
  saveWalls,
  updateProject,
} from "./project.service.js";

export const uploadSignatureHandler: RequestHandler = (_req, res) => {
  sendResponse(res, 200, "OK", createUploadSignature());
};

export const createProjectHandler: RequestHandler = async (req, res) => {
  const dto = createProjectDto.parse(req.body);
  const project = await createProject(res.locals.userId as string, dto);
  sendResponse(res, 201, "Project created", project);
};

export const getProjectHandler: RequestHandler = async (req, res) => {
  const { id } = projectIdDto.parse(req.params);
  sendResponse(
    res,
    200,
    "OK",
    await getProject(res.locals.userId as string, id),
  );
};

export const saveWallsHandler: RequestHandler = async (req, res) => {
  const { id } = projectIdDto.parse(req.params);
  const { walls } = saveWallsDto.parse(req.body);
  const project = await saveWalls(res.locals.userId as string, id, walls);
  sendResponse(res, 200, "Walls saved", project);
};

export const saveDesignHandler: RequestHandler = async (req, res) => {
  const { id } = projectIdDto.parse(req.params);
  const dto = saveDesignDto.parse(req.body);
  const project = await saveDesign(res.locals.userId as string, id, dto);
  sendResponse(res, 200, "Design saved", project);
};

export const listProjectsHandler: RequestHandler = async (_req, res) => {
  sendResponse(res, 200, "OK", await listProjects(res.locals.userId as string));
};

export const listAllDesignsHandler: RequestHandler = async (_req, res) => {
  sendResponse(res, 200, "OK", await listAllDesigns());
};

export const updateProjectHandler: RequestHandler = async (req, res) => {
  const { id } = projectIdDto.parse(req.params);
  const dto = updateProjectDto.parse(req.body);
  const project = await updateProject(res.locals.userId as string, id, dto);
  sendResponse(res, 200, "Design updated", project);
};

export const duplicateProjectHandler: RequestHandler = async (req, res) => {
  const { id } = projectIdDto.parse(req.params);
  const project = await duplicateProject(res.locals.userId as string, id);
  sendResponse(res, 201, "Design duplicated", project);
};

export const deleteProjectHandler: RequestHandler = async (req, res) => {
  const { id } = projectIdDto.parse(req.params);
  await deleteProject(res.locals.userId as string, id);
  sendResponse(res, 200, "Design deleted", null);
};
