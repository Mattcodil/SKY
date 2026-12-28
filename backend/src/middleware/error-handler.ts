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

  // express.json() could not parse the request body.
  if ((error as { type?: string }).type === "entity.parse.failed") {
    return res.status(400).json({
      status: "error",
      message: "Invalid JSON body",
    });
  }

  const statusCode =
    error.statusCode ??
    error.status ??
    500;

  // Server errors can carry database or file details: log them, never send them.
  return res.status(statusCode).json({
    status: "error",
    message:
      statusCode < 500 && error.message
        ? error.message
        : "Internal server error",
  });
};
