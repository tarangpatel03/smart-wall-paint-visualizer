import type { RequestHandler } from "express";

// By file, not the barrel: feature routes import this middleware, so a barrel would be circular.
import { trackSession } from "../../features/activity/activity.service.js";
import { findUserById } from "../../features/users/user.repository.js";
import { HttpError } from "../errors/index.js";
import { AUTH_COOKIE_NAME, verifyToken } from "../utils/index.js";

// Puts the signed-in user's id in res.locals.userId.
export const requireAuth: RequestHandler = async (req, res, next) => {
  const token: unknown = req.cookies?.[AUTH_COOKIE_NAME];
  if (typeof token !== "string") throw new HttpError(401, "Not signed in");
  const userId = verifyToken(token);
  res.locals.userId = userId;
  await trackSession(userId);
  next();
};

// Use after requireAuth. Role is read from the DB so role changes apply at once.
export const requireAdmin: RequestHandler = async (_req, res, next) => {
  const user = await findUserById(res.locals.userId as string);
  if (!user) throw new HttpError(401, "Not signed in");
  if (user.role !== "admin") throw new HttpError(403, "Admins only");
  next();
};
