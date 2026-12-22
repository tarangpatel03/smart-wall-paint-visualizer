import type { RequestHandler } from "express";

import {
  AUTH_COOKIE_NAME,
  authCookieOptions,
} from "../../common/utils/index.js";
import { getCurrentUser, login, register } from "./auth.service.js";
import { loginDto, registerDto } from "./dto/index.js";

export const registerHandler: RequestHandler = async (req, res) => {
  const { user, token } = await register(registerDto.parse(req.body));
  res.cookie(AUTH_COOKIE_NAME, token, authCookieOptions);
  res.status(201).json({ user });
};

export const loginHandler: RequestHandler = async (req, res) => {
  const { user, token } = await login(loginDto.parse(req.body));
  res.cookie(AUTH_COOKIE_NAME, token, authCookieOptions);
  res.json({ user });
};

export const logoutHandler: RequestHandler = (_req, res) => {
  res.clearCookie(AUTH_COOKIE_NAME, authCookieOptions);
  res.status(204).end();
};

export const meHandler: RequestHandler = async (_req, res) => {
  const user = await getCurrentUser(res.locals.userId as string);
  res.json({ user });
};
