import type { ErrorRequestHandler, RequestHandler } from "express";
import { ZodError } from "zod";

import { sendResponse } from "../utils/index.js";

export const notFoundHandler: RequestHandler = (_req, res) => {
  sendResponse(res, 404, "Not found", null);
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ZodError) {
    sendResponse(res, 400, err.issues[0]?.message ?? "Invalid input", null);
    return;
  }
  const status =
    typeof err.status === "number" && err.status >= 400 ? err.status : 500;
  if (status >= 500) console.error(err);
  sendResponse(
    res,
    status,
    status >= 500 ? "Internal server error" : err.message,
    null,
  );
};
