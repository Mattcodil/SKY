import { Request, Response, NextFunction } from "express";

type Options = {
  windowMs: number;
  max: number;
  message?: string;
};

/**
 * Minimal in-memory fixed-window rate limiter (per client IP).
 * Good enough for a single instance; swap for a Redis-backed
 * limiter if the API is ever scaled horizontally.
 */
export const rateLimit = ({
  windowMs,
  max,
  message = "تعداد درخواست‌ها زیاد است. کمی بعد دوباره تلاش کن.",
}: Options) => {
  const hits = new Map<string, { count: number; resetAt: number }>();

  const sweep = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of hits) {
      if (entry.resetAt <= now) hits.delete(key);
    }
  }, windowMs);
  sweep.unref();

  return (req: Request, res: Response, next: NextFunction) => {
    const key = req.ip ?? "unknown";
    const now = Date.now();
    const entry = hits.get(key);

    if (!entry || entry.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }

    entry.count += 1;

    if (entry.count > max) {
      res.setHeader(
        "Retry-After",
        Math.ceil((entry.resetAt - now) / 1000).toString()
      );
      return res.status(429).json({
        status: "error",
        message,
      });
    }

    return next();
  };
};
