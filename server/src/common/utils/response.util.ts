import type { ApiResponse } from "@shared";
import type { Response } from "express";

// The only way responses are sent, so every one has the same envelope.
export const sendResponse = <P>(
  res: Response,
  statusCode: number,
  message: string,
  payload: P,
) => {
  const body: ApiResponse<P> = {
    requestId: res.locals.requestId as string,
    result: statusCode < 400,
    message,
    payload,
    statusCode,
  };
  res.status(statusCode).json(body);
};
