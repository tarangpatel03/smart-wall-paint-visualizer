import type { RequestHandler } from "express";

import { sendResponse } from "../../common/utils/index.js";
import { patternIdDto, savePatternDto } from "./dto/index.js";
import {
  addFavourite,
  createPattern,
  createPatternUploadSignature,
  listAllPatterns,
  listPatterns,
  removeFavourite,
  removePattern,
  updatePattern,
} from "./pattern.service.js";

export const listAllPatternsHandler: RequestHandler = async (_req, res) => {
  sendResponse(res, 200, "OK", await listAllPatterns());
};

export const patternUploadSignatureHandler: RequestHandler = (_req, res) => {
  sendResponse(res, 200, "OK", createPatternUploadSignature());
};

export const createPatternHandler: RequestHandler = async (req, res) => {
  const pattern = await createPattern(savePatternDto.parse(req.body));
  sendResponse(res, 201, "Pattern added", pattern);
};

export const updatePatternHandler: RequestHandler = async (req, res) => {
  const { id } = patternIdDto.parse(req.params);
  const pattern = await updatePattern(id, savePatternDto.parse(req.body));
  sendResponse(res, 200, "Pattern updated", pattern);
};

export const removePatternHandler: RequestHandler = async (req, res) => {
  const { id } = patternIdDto.parse(req.params);
  const hidden = await removePattern(id);
  sendResponse(res, 200, hidden ? "Pattern hidden" : "Pattern removed", hidden);
};

export const listPatternsHandler: RequestHandler = async (_req, res) => {
  sendResponse(res, 200, "OK", await listPatterns(res.locals.userId as string));
};

export const addFavouritePatternHandler: RequestHandler = async (req, res) => {
  const { id } = patternIdDto.parse(req.params);
  const user = await addFavourite(res.locals.userId as string, id);
  sendResponse(res, 200, "Added to favourites", user);
};

export const removeFavouritePatternHandler: RequestHandler = async (
  req,
  res,
) => {
  const { id } = patternIdDto.parse(req.params);
  const user = await removeFavourite(res.locals.userId as string, id);
  sendResponse(res, 200, "Removed from favourites", user);
};
