import { Router, type RequestHandler } from "express";

import { loginLimiter, requireAuth } from "../../common/middleware/index.js";
import { AUTH_COOKIE_NAME, sendResponse } from "../../common/utils/index.js";
import {
  loginHandler,
  logoutHandler,
  meHandler,
  registerHandler,
} from "./auth.controller.js";

export const authRouter = Router();

// Signed out is a normal answer for /me, not a 401 in the visitor's console.
const answerSignedOut: RequestHandler = (req, res, next) => {
  if (req.cookies?.[AUTH_COOKIE_NAME]) return next();
  sendResponse(res, 200, "Not signed in", null);
};

authRouter.post("/register", registerHandler);
authRouter.post("/login", loginLimiter, loginHandler);
authRouter.post("/logout", logoutHandler);
authRouter.get("/me", answerSignedOut, requireAuth, meHandler);
