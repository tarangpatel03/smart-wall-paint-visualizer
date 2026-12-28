import type { RequestHandler } from "express";

import { sendResponse } from "../../common/utils/index.js";
import {
  addFavourite,
  createColour,
  listAllColours,
  listColours,
  removeColour,
  removeFavourite,
  updateColour,
} from "./colour.service.js";
import { colourIdDto, saveColourDto } from "./dto/index.js";

export const listColoursHandler: RequestHandler = async (_req, res) => {
  sendResponse(res, 200, "OK", await listColours(res.locals.userId as string));
};

export const listAllColoursHandler: RequestHandler = async (_req, res) => {
  sendResponse(res, 200, "OK", await listAllColours());
};

export const createColourHandler: RequestHandler = async (req, res) => {
  const colour = await createColour(saveColourDto.parse(req.body));
  sendResponse(res, 201, "Colour added", colour);
};

export const updateColourHandler: RequestHandler = async (req, res) => {
  const { id } = colourIdDto.parse(req.params);
  const colour = await updateColour(id, saveColourDto.parse(req.body));
  sendResponse(res, 200, "Colour updated", colour);
};

export const removeColourHandler: RequestHandler = async (req, res) => {
  const { id } = colourIdDto.parse(req.params);
  const hidden = await removeColour(id);
  sendResponse(res, 200, hidden ? "Colour hidden" : "Colour removed", hidden);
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
