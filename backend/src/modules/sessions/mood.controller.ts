import { debugLog } from "../../utils/logger";
import { encryptMessage } from "../../utils/message-crypto";
import { SESSION_TTL_MS } from "./session.config";
import { Request, Response } from "express";
import { prisma } from "../../config/prisma";
import { recommendContent } from "../content/content.service";
import { buildSafetyResponse } from "../safety/safety.response.service";
import { runSafetyPipeline } from "../safety/safety.pipeline";
import {
  SafetyDecision,
  SafetyMonitoringMode,
} from "../safety/safety.types";
import { generateResponse } from "./response/response.engine";

const mapDecisionToSafetyLevel = (
  decision: SafetyDecision
) => {
  switch (decision) {
    case "CRISIS":
    case "HIGH_RISK_LOW_CONF":
      return "CRISIS";

    case "ELEVATED":
    case "LOW_CONFIDENCE":
    case "HUMAN_REVIEW_REQUIRED":
      return "ELEVATED";

    case "NORMAL":
    default:
      return "NORMAL";
  }
};

const calculateElevatedStreak = (
  currentStreak: number,
  decision: SafetyDecision
) => {
  if (
    decision === "ELEVATED" ||
    decision === "LOW_CONFIDENCE"
  ) {
    return currentStreak + 1;
  }

  return 0;
};

export const createMoodCheckIn = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      sessionId,
      emotion,
      state,
      context,
      intensity,
      message,
    } = req.body;

    debugLog(
      "========== CHECK-IN START =========="
    );

    debugLog(
      "CHECK-IN CONTROLLER HIT"
    );

    debugLog("REQUEST DATA", {
      sessionId,
      emotion,
      state,
      context,
      intensity,
      message,
    });

    // ----------------------------------------
    // 1. Validate sessionId
    // ----------------------------------------

    if (!sessionId) {
      return res.status(400).json({
        status: "error",
        message: "sessionId is required",
      });
    }

    // ----------------------------------------
    // 2. Validate emotion
    // ----------------------------------------

    if (!emotion) {
      return res.status(400).json({
        status: "error",
        message: "emotion is required",
      });
    }

    // ----------------------------------------
    // 3. Validate intensity
    // ----------------------------------------

    if (
      typeof intensity !== "number" ||
      intensity < 1 ||
      intensity > 5
    ) {
      return res.status(400).json({
        status: "error",
        message:
          "intensity must be a number between 1 and 5",
      });
    }

    // ----------------------------------------
    // 4. Load anonymous session
    // ----------------------------------------

    const session =
      await prisma.anonymousSession.findUnique({
        where: {
          id: sessionId,
        },
      });

    debugLog("SESSION QUERY RESULT", {
      found: !!session,
      sessionId,
      expiresAt: session?.expiresAt,
      lastSeenAt: session?.lastSeenAt,
      createdAt: session?.createdAt,
      monitoringMode:
        session?.safetyMonitoringMode,
      elevatedStreak:
        session?.safetyElevatedStreak,
      lastDecision:
        session?.safetyLastDecision,
    });

    if (!session) {
      return res.status(404).json({
        status: "error",
        message:
          "Anonymous session not found",
      });
    }

    // ----------------------------------------
    // 5. Check expiration
    // ----------------------------------------

    const now = new Date();

    const expiresAt = session.expiresAt;

    const expired =
      !!expiresAt &&
      expiresAt.getTime() <= now.getTime();

    debugLog("SESSION EXPIRY DEBUG", {
      sessionId,
      expiresAt,
      now,
      expiresAtMs:
        expiresAt?.getTime() ?? null,
      nowMs: now.getTime(),
      differenceMs:
        expiresAt
          ? expiresAt.getTime() -
            now.getTime()
          : null,
      differenceMinutes:
        expiresAt
          ? (expiresAt.getTime() -
              now.getTime()) /
            60000
          : null,
      expired,
    });

    if (expired) {
      debugLog(
        "SESSION EXPIRED - RETURNING 410"
      );

      return res.status(410).json({
        status: "error",
        message:
          "Anonymous session has expired",
      });
    }

    debugLog(
      "SESSION VALID - CONTINUING"
    );

    // ----------------------------------------
    // 6. Run new Safety Pipeline
    // ----------------------------------------

    const safetySession = {
      monitoringMode:
        session.safetyMonitoringMode as SafetyMonitoringMode,

      elevatedStreak:
        session.safetyElevatedStreak,

      lastDecision:
        (session.safetyLastDecision ??
          null) as SafetyDecision | null,
    };

    // A strong positive feeling is not a warning sign.
    const isPositive =
      emotion === "HAPPY" || emotion === "MOTIVATION";

    const pipelineResult = runSafetyPipeline(
      message ?? "",
      isPositive ? 1 : intensity,
      safetySession
    );
    debugLog(
      "SAFETY PIPELINE RESULT",
      {
        analysis:
          pipelineResult.analysis,

        decision:
          pipelineResult.decision,

        actions:
          pipelineResult.actions,
      }
    );

    // ----------------------------------------
    // 7. Convert SafetyDecision
    //    to database SafetyLevel
    // ----------------------------------------

    const safetyLevel =
      mapDecisionToSafetyLevel(
        pipelineResult.decision
      );

    debugLog(
      "MAPPED SAFETY LEVEL",
      {
        decision:
          pipelineResult.decision,
        safetyLevel,
      }
    );

    // ----------------------------------------
    // 8. Build user-facing safety response
    // ----------------------------------------

    const safetyResponse =
      buildSafetyResponse(
        safetyLevel
      );

    debugLog(
      "SAFETY RESPONSE BUILT",
      {
        level:
          safetyResponse.level,

        requiresImmediateSupport:
          safetyResponse.requiresImmediateSupport,
      }
    );

    // ----------------------------------------
    // 9. Calculate new monitoring state
    // ----------------------------------------

    const newElevatedStreak =
      calculateElevatedStreak(
        session.safetyElevatedStreak,
        pipelineResult.decision
      );

    const newMonitoringMode =
      pipelineResult.actions.monitoringMode;

    debugLog(
      "SAFETY SESSION UPDATE",
      {
        previousMode:
          session.safetyMonitoringMode,

        newMode:
          newMonitoringMode,

        previousStreak:
          session.safetyElevatedStreak,

        newStreak:
          newElevatedStreak,

        previousDecision:
          session.safetyLastDecision,

        newDecision:
          pipelineResult.decision,
      }
    );

    // ----------------------------------------
    // 10. Save check-in
    // ----------------------------------------

    const checkIn =
      await prisma.moodCheckIn.create({
        data: {
          sessionId,
          emotion,
          state: state ?? null,
          context: context ?? null,
          intensity,
          message: message
            ? encryptMessage(String(message), sessionId)
            : null,
          safetyLevel,
        },
      });

    debugLog("CHECK-IN CREATED", {
      id: checkIn.id,
      sessionId:
        checkIn.sessionId,
      safetyLevel:
        checkIn.safetyLevel,
      createdAt:
        checkIn.createdAt,
    });

    // ----------------------------------------
    // 11. Update safety session state
    // ----------------------------------------

    const updatedSession =
      await prisma.anonymousSession.update({
        where: {
          id: sessionId,
        },

        data: {
          lastSeenAt: new Date(),

          // Sliding expiry: an active user keeps their history.
          expiresAt: new Date(
            Date.now() + SESSION_TTL_MS
          ),

          safetyMonitoringMode:
            newMonitoringMode,

          safetyElevatedStreak:
            newElevatedStreak,

          safetyLastDecision:
            pipelineResult.decision,
        },
      });

    debugLog(
      "SAFETY SESSION UPDATED",
      {
        sessionId:
          updatedSession.id,

        monitoringMode:
          updatedSession.safetyMonitoringMode,

        elevatedStreak:
          updatedSession.safetyElevatedStreak,

        lastDecision:
          updatedSession.safetyLastDecision,

        expiresAt:
          updatedSession.expiresAt,

        lastSeenAt:
          updatedSession.lastSeenAt,
      }
    );



    // ----------------------------------------
    // 11.5 Stop automated response if required
    // ----------------------------------------

    if (
      pipelineResult.actions.automatedCycleStopped
    ) {
      debugLog(
        "AUTOMATED CYCLE STOPPED",
        {
          decision: pipelineResult.decision,
          sessionId: updatedSession.id,
        }
      );

      return res.status(201).json({
        status: "ok",

        checkIn: {
          id: checkIn.id,
          emotion: checkIn.emotion,
          state: checkIn.state,
          context: checkIn.context,
          intensity: checkIn.intensity,
          message: message || null,
          safetyLevel: checkIn.safetyLevel,
          createdAt: checkIn.createdAt,
        },

        safety: safetyResponse,

        safetyDecision:
          pipelineResult.decision,

        safetyAnalysis:
          pipelineResult.analysis,

        safetyActions:
          pipelineResult.actions,

        response: [],
        content: [],

        automatedCycleStopped: true,
      });
    }
    



    // ----------------------------------------
    // 12. Generate Sky response
    // ----------------------------------------

    const skyResponse =
      generateResponse({
        emotion:
          checkIn.emotion,

        state:
          checkIn.state,

        context:
          checkIn.context,

        intensity:
          checkIn.intensity,

        safetyLevel:
          checkIn.safetyLevel,
      });

    debugLog(
      "SKY RESPONSE GENERATED",
      {
        count:
          skyResponse.length,
      }
    );

    // ----------------------------------------
    // 13. Recommend content
    // ----------------------------------------

    const recommendedContent =
      await recommendContent({
        emotion:
          checkIn.emotion,

        state:
          checkIn.state,

        context:
          checkIn.context,

        intensity:
          checkIn.intensity,

        safetyLevel:
          checkIn.safetyLevel,
      });

    debugLog(
      "CONTENT RECOMMENDATIONS",
      {
        count:
          recommendedContent.length,
      }
    );

    // ----------------------------------------
    // 14. Final response
    // ----------------------------------------

    debugLog(
      "CHECK-IN SUCCESS - RETURNING 201"
    );

    debugLog(
      "========== CHECK-IN END: 201 =========="
    );

    return res.status(201).json({
      status: "ok",

      checkIn: {
        id: checkIn.id,
        emotion:
          checkIn.emotion,
        state:
          checkIn.state,
        context:
          checkIn.context,
        intensity:
          checkIn.intensity,
        message:
          message || null,
        safetyLevel:
          checkIn.safetyLevel,
        createdAt:
          checkIn.createdAt,
      },

      safety: safetyResponse,

      safetyDecision:
        pipelineResult.decision,

      safetyAnalysis:
        pipelineResult.analysis,

      safetyActions:
        pipelineResult.actions,

      response:
        skyResponse,

      content:
        recommendedContent,
    });
  } catch (error) {
    console.error(
      "Create mood check-in error:",
      error
    );

    return res.status(500).json({
      status: "error",
      message:
        "Internal server error",
    });
  }
};
