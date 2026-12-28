import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";

import { env } from "./common/config/index.js";
import {
  errorHandler,
  notFoundHandler,
  requestId,
} from "./common/middleware/index.js";
import { sendResponse } from "./common/utils/index.js";
import { overviewRouter } from "./features/activity/index.js";
import { authRouter } from "./features/auth/index.js";
import { colourRouter } from "./features/colours/index.js";
import { projectRouter } from "./features/projects/index.js";
import { settingsRouter } from "./features/settings/index.js";
import { userRouter } from "./features/users/index.js";

const app = express();

app.use(requestId);
app.use(helmet());
app.use(cors({ origin: env.CLIENT_ORIGIN, credentials: true }));
app.use(
  "/api",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    handler: (_req, res) =>
      sendResponse(res, 429, "Too many requests, please try again later", null),
  }),
);
// Brush walls can be large.
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/colours", colourRouter);
app.use("/api/overview", overviewRouter);
app.use("/api/projects", projectRouter);
app.use("/api/settings", settingsRouter);
app.use("/api/users", userRouter);

app.get("/api/health", (_req, res) => {
  sendResponse(res, 200, "OK", null);
});

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
