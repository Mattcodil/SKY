import { createHash, timingSafeEqual } from "crypto";
import { Request, Response, NextFunction } from "express";

const sha256 = (value: string): Buffer =>
  createHash("sha256").update(value).digest();

/**
 * Protects admin/moderation routes with a shared secret sent in the
 * "x-admin-key" header. If ADMIN_API_KEY is not configured the admin
 * API is disabled entirely (fails closed).
 */
export const requireAdmin = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const expected = process.env.ADMIN_API_KEY;

  if (!expected) {
    return res.status(503).json({
      status: "error",
      message: "Admin API is not configured.",
    });
  }

  const provided = req.header("x-admin-key");

  if (
    typeof provided !== "string" ||
    !timingSafeEqual(sha256(provided), sha256(expected))
  ) {
    return res.status(401).json({
      status: "error",
      message: "Unauthorized.",
    });
  }

  return next();
};
