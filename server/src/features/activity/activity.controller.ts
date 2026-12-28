import type { RequestHandler } from "express";

import { sendResponse } from "../../common/utils/index.js";
import { getOverview } from "./activity.service.js";

export const overviewHandler: RequestHandler = async (_req, res) => {
  sendResponse(res, 200, "OK", await getOverview());
};
