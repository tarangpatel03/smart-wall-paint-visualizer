import type { RequestHandler } from "express";
import { rateLimit } from "express-rate-limit";

import { sendResponse } from "../utils/index.js";

const WINDOW_MS = 15 * 60 * 1000;

const tooManyHandler: RequestHandler = (_req, res) =>
  sendResponse(res, 429, "Too many requests, please try again later", null);

// shortcut: counts live in this process, so each Vercel instance has its own; use a shared store when limits must be exact.
export const apiLimiter = rateLimit({
  windowMs: WINDOW_MS,
  limit: 300,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  handler: tooManyHandler,
});

// Counts failed sign-ins only.
export const loginLimiter = rateLimit({
  windowMs: WINDOW_MS,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  handler: tooManyHandler,
});
