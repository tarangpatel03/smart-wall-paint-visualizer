import type { RequestHandler } from "express";

import { sendResponse } from "../../common/utils/index.js";
import {
  addFavourite,
  listActiveColours,
  removeFavourite,
} from "./colour.service.js";
import { colourIdDto } from "./dto/index.js";

export const listColoursHandler: RequestHandler = async (_req, res) => {
  sendResponse(res, 200, "OK", await listActiveColours());
};

export const addFavouriteHandler: RequestHandler = async (req, res) => {
  const { id } = colourIdDto.parse(req.params);
  const user = await addFavourite(res.locals.userId as string, id);
  sendResponse(res, 200, "Added to favourites", user);
};

export const removeFavouriteHandler: RequestHandler = async (req, res) => {
  const { id } = colourIdDto.parse(req.params);
  const user = await removeFavourite(res.locals.userId as string, id);
  sendResponse(res, 200, "Removed from favourites", user);
};
