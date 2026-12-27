import { Router } from "express";
import { runSafetyPipeline } from "./safety.pipeline";
import {
  SafetySessionContext,
} from "./safety.types";

const router = Router();

router.post("/analyze", (req, res) => {
  try {
    // The chat screen has no intensity control: without one, the
    // decision rests on the text alone (1 never raises the level).
    const {
      message,
      intensity = 1,
    } = req.body;

    if (
      typeof message !== "string" ||
      !message.trim()
    ) {
      return res.status(400).json({
        status: "error",
        message: "متن پیام الزامی است.",
      });
    }

    if (
      typeof intensity !== "number" ||
      intensity < 1 ||
      intensity > 5
    ) {
      return res.status(400).json({
        status: "error",
        message:
          "intensity باید عددی بین 1 و 5 باشد.",
      });
    }

    const session: SafetySessionContext = {
      monitoringMode: "NORMAL",
      elevatedStreak: 0,
      lastDecision: null,
    };

    const result = runSafetyPipeline(
      message,
      intensity,
      session
    );

    return res.json({
      status: "success",
      decision: result.decision,
      actions: result.actions.actions,
      monitoringMode:
        result.actions.monitoringMode,
      automatedCycleStopped:
        result.actions.automatedCycleStopped,
    });
  } catch (error) {
    console.error(
      "Safety analyze error:",
      error
    );

    return res.status(500).json({
      status: "error",
      message:
        "خطا در تحلیل ایمنی پیام.",
    });
  }
});

export default router;