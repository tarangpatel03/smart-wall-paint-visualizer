import type { RequestHandler } from "express";
import { randomUUID } from "node:crypto";

// Gives each request an id; sendResponse puts it in the body.
export const requestId: RequestHandler = (_req, res, next) => {
  res.locals.requestId = randomUUID();
  res.setHeader("X-Request-Id", res.locals.requestId);
  next();
};
