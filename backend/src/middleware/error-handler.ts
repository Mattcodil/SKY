import { Request, Response, NextFunction } from "express";

type ErrorWithStatus = Error & {
  status?: number;
  statusCode?: number;
};

export const errorHandler = (
  error: ErrorWithStatus,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error("Unhandled error:", error);

  /*
   * JSON parsing error
   * Happens when express.json() cannot parse
   * the request body.
   */
  if (error instanceof SyntaxError) {
    return res.status(400).json({
      status: "error",
      message: "Invalid JSON body",
    });
  }

  const statusCode =
    error.statusCode ??
    error.status ??
    500;

  return res.status(statusCode).json({
    status: "error",
    message:
      error.message || "Internal server error",
  });
};
