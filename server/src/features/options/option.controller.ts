import type { RequestHandler } from "express";

import { sendResponse } from "../../common/utils/index.js";
import { optionIdDto, saveOptionDto } from "./dto/index.js";
import {
  createOption,
  listOptions,
  removeOption,
  updateOption,
} from "./option.service.js";

export const listOptionsHandler: RequestHandler = async (_req, res) => {
  sendResponse(res, 200, "OK", await listOptions());
};

export const createOptionHandler: RequestHandler = async (req, res) => {
  const option = await createOption(saveOptionDto.parse(req.body));
  sendResponse(res, 201, "Option added", option);
};

export const updateOptionHandler: RequestHandler = async (req, res) => {
  const { id } = optionIdDto.parse(req.params);
  const option = await updateOption(id, saveOptionDto.parse(req.body));
  sendResponse(res, 200, "Option updated", option);
};

export const removeOptionHandler: RequestHandler = async (req, res) => {
  const { id } = optionIdDto.parse(req.params);
  await removeOption(id);
  sendResponse(res, 200, "Option removed", null);
};
