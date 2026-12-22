import type { ErrorRequestHandler, RequestHandler } from "express";

// Every error response uses this one shape: { message: string }.
export const notFoundHandler: RequestHandler = (_req, res) => {
  res.status(404).json({ message: "Not found" });
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const status =
    typeof err.status === "number" && err.status >= 400 ? err.status : 500;
  if (status >= 500) console.error(err);
  res
    .status(status)
    .json({ message: status >= 500 ? "Internal server error" : err.message });
};
