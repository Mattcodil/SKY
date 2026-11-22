import express from "express";
import cors from "cors";
import helmet from "helmet";
import safetyRoutes from "./modules/safety/safety.route";
import adminRoutes from "./modules/stories/admin.route";
import sessionRoutes from "./modules/sessions/session.routes";
import moodRoutes from "./modules/sessions/mood.routes";
import storiesRoutes from "./modules/stories/routes/stories.routes";
import contentFeedbackRoutes from "./modules/content/content.feedback.route";
import { requireAdmin } from "./middleware/admin-auth";
import { rateLimit } from "./middleware/rate-limit";
import { errorHandler } from "./middleware/error-handler";

const app = express();

// Behind a reverse proxy (nginx, etc.) so req.ip is the real client.
app.set("trust proxy", 1);

app.use(helmet());

/*
 * Allowed web origins come from CORS_ORIGINS (comma-separated).
 * Requests without an Origin header (curl, server-to-server) are allowed.
 */
const allowedOrigins = (process.env.CORS_ORIGINS ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
  })
);

app.use(express.json({ limit: "100kb" }));

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// General limit for the whole API, stricter for write-heavy endpoints.
const apiLimiter = rateLimit({ windowMs: 60_000, max: 120 });
const writeLimiter = rateLimit({ windowMs: 60_000, max: 20 });

app.use("/api", apiLimiter);
app.use("/api/admin", requireAdmin, adminRoutes);
app.use("/api/session", writeLimiter, sessionRoutes);
app.use("/api/check-in", writeLimiter, moodRoutes);
app.use("/api/stories", storiesRoutes);
app.use("/api/content", writeLimiter, contentFeedbackRoutes);
app.use("/api/safety", writeLimiter, safetyRoutes);

app.use((_req, res) => {
  res.status(404).json({
    status: "error",
    message: "Not found",
  });
});

app.use(errorHandler);

export default app;
