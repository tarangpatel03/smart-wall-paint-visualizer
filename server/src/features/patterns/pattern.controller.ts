import type { RequestHandler } from "express";

import { sendResponse } from "../../common/utils/index.js";
import { listPatterns } from "./pattern.service.js";

export const listPatternsHandler: RequestHandler = async (_req, res) => {
  sendResponse(res, 200, "OK", await listPatterns(res.locals.userId as string));
};
