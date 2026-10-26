
import { Router } from "express";
import { createMoodCheckIn } from "./mood.controller";
import { getMoodHistory } from "./mood-history.controller";

const router = Router();

router.post("/", createMoodCheckIn);
router.get("/history", getMoodHistory);

export default router;
