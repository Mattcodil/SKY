import express from "express";
import cors from "cors";
import safetyRoutes from "./modules/safety/safety.route";
import adminRoutes from "./modules/stories/admin.route";
import sessionRoutes from "./modules/sessions/session.routes";
import moodRoutes from "./modules/sessions/mood.routes";
import storiesRoutes from "./modules/stories/routes/stories.routes";
const app = express();

app.use(
  cors({
    origin: true,
  })
);

app.use(express.json());
app.use("/api/admin", adminRoutes);
app.use("/api/session", sessionRoutes);
app.use("/api/check-in", moodRoutes);
app.use("/api/stories", storiesRoutes);
app.use("/api/safety", safetyRoutes);
export default app;