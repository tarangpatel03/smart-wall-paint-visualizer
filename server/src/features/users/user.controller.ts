import type { RequestHandler } from "express";

import { sendResponse } from "../../common/utils/index.js";
import { listUsers } from "./user.service.js";

export const listUsersHandler: RequestHandler = async (_req, res) => {
  sendResponse(res, 200, "OK", await listUsers());
};
