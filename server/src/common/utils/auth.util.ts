import type { CookieOptions } from "express";
import jwt from "jsonwebtoken";

import { env } from "../config/index.js";
import { HttpError } from "../errors/index.js";

const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export const AUTH_COOKIE_NAME = "token";

export const authCookieOptions: CookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: env.NODE_ENV === "production",
  maxAge: TOKEN_TTL_MS,
};

export const signToken = (userId: string) =>
  jwt.sign({}, env.JWT_SECRET, {
    subject: userId,
    expiresIn: TOKEN_TTL_MS / 1000,
  });

export const verifyToken = (token: string) => {
  try {
    const payload = jwt.verify(token, env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
    if (typeof payload === "string" || !payload.sub) throw new Error();
    return payload.sub;
  } catch {
    throw new HttpError(401, "Not signed in");
  }
};
