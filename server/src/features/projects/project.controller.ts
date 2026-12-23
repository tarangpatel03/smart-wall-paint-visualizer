import type { RequestHandler } from "express";

import { sendResponse } from "../../common/utils/index.js";
import { createProjectDto, projectIdDto, saveWallsDto } from "./dto/index.js";
import {
  createProject,
  createUploadSignature,
  getProject,
  saveWalls,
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
