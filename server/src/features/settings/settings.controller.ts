import type { RequestHandler } from "express";

import { sendResponse } from "../../common/utils/index.js";
import { saveSettingsDto } from "./dto/index.js";
import { getSettings, saveSettings } from "./settings.service.js";

export const getSettingsHandler: RequestHandler = async (_req, res) => {
  sendResponse(res, 200, "OK", await getSettings());
};

export const saveSettingsHandler: RequestHandler = async (req, res) => {
  const settings = await saveSettings(saveSettingsDto.parse(req.body));
  sendResponse(res, 200, "Settings saved", settings);
};
