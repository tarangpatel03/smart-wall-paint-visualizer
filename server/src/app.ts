import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";

import { env } from "./common/config/index.js";
import {
  apiLimiter,
  errorHandler,
  notFoundHandler,
  requestId,
} from "./common/middleware/index.js";
import { sendResponse } from "./common/utils/index.js";
import { overviewRouter } from "./features/activity/index.js";
import { authRouter } from "./features/auth/index.js";
import { colourRouter } from "./features/colours/index.js";
import { optionRouter } from "./features/options/index.js";
import { patternRouter } from "./features/patterns/index.js";
import { projectRouter } from "./features/projects/index.js";
import { settingsRouter } from "./features/settings/index.js";
import { userRouter } from "./features/users/index.js";

const app = express();

// Vercel's proxy passes on the visitor's address. Off locally, where the header could be faked.
if (env.NODE_ENV === "production") app.set("trust proxy", 1);

app.use(requestId);
app.use(helmet());
app.use(cors({ origin: env.CLIENT_ORIGIN, credentials: true }));
app.use("/api", apiLimiter);
// Brush walls can be large.
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/colours", colourRouter);
app.use("/api/options", optionRouter);
app.use("/api/overview", overviewRouter);
app.use("/api/patterns", patternRouter);
app.use("/api/projects", projectRouter);
app.use("/api/settings", settingsRouter);
app.use("/api/users", userRouter);

app.get("/api/health", (_req, res) => {
  sendResponse(res, 200, "OK", null);
});

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
