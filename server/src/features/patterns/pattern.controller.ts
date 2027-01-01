import type { RequestHandler } from "express";

import { sendResponse } from "../../common/utils/index.js";
import { patternIdDto } from "./dto/index.js";
import {
  addFavourite,
  listPatterns,
  removeFavourite,
} from "./pattern.service.js";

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
