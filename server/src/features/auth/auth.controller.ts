import type { RequestHandler } from "express";

import {
  AUTH_COOKIE_NAME,
  authCookieOptions,
  sendResponse,
} from "../../common/utils/index.js";
import { getCurrentUser, login, register } from "./auth.service.js";
import { loginDto, registerDto } from "./dto/index.js";

export const registerHandler: RequestHandler = async (req, res) => {
  const { user, token } = await register(registerDto.parse(req.body));
  res.cookie(AUTH_COOKIE_NAME, token, authCookieOptions);
  sendResponse(res, 201, "Account created", user);
};

export const loginHandler: RequestHandler = async (req, res) => {
  const { user, token } = await login(loginDto.parse(req.body));
  res.cookie(AUTH_COOKIE_NAME, token, authCookieOptions);
  sendResponse(res, 200, "Signed in", user);
};

export const logoutHandler: RequestHandler = (_req, res) => {
  res.clearCookie(AUTH_COOKIE_NAME, authCookieOptions);
  sendResponse(res, 200, "Signed out", null);
};

export const meHandler: RequestHandler = async (_req, res) => {
  const user = await getCurrentUser(res.locals.userId as string);
  sendResponse(res, 200, "OK", user);
};
