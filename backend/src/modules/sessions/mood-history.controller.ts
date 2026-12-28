
import type { Request, Response } from "express";
import { prisma } from "../../config/prisma";
import { decryptMessage } from "../../utils/message-crypto";

export async function getMoodHistory(
  req: Request,
  res: Response
) {
  try {
    const sessionId = req.query.sessionId;
    const rawLimit = req.query.limit;
    const rawCursor = req.query.cursor;

    if (
      typeof sessionId !== "string" ||
      sessionId.trim().length === 0
    ) {
      return res.status(400).json({
        status: "error",
        message: "sessionId is required.",
      });
    }

    let limit = 20;

    if (rawLimit !== undefined) {
      if (
        typeof rawLimit !== "string" ||
        !/^\d+$/.test(rawLimit)
      ) {
        return res.status(400).json({
          status: "error",
          message: "Invalid limit.",
        });
      }

      limit = Number(rawLimit);
    }

    if (limit < 1 || limit > 50) {
      return res.status(400).json({
        status: "error",
        message: "limit must be between 1 and 50.",
      });
    }

    if (
      rawCursor !== undefined &&
      (typeof rawCursor !== "string" ||
        rawCursor.trim().length === 0)
    ) {
      return res.status(400).json({
        status: "error",
        message: "Invalid cursor.",
      });
    }

    const session = await prisma.anonymousSession.findUnique({
      where: { id: sessionId },
      select: {
        id: true,
        expiresAt: true,
      },
    });

    if (
      !session ||
      (session.expiresAt !== null &&
        session.expiresAt <= new Date())
    ) {
      return res.status(404).json({
        status: "error",
        message: "Session not found or expired.",
      });
    }

    if (typeof rawCursor === "string") {
      const cursorCheck = await prisma.moodCheckIn.findFirst({
        where: {
          id: rawCursor,
          sessionId,
        },
        select: { id: true },
      });

      if (!cursorCheck) {
        return res.status(400).json({
          status: "error",
          message: "Invalid cursor.",
        });
      }
    }

    const rows = await prisma.moodCheckIn.findMany({
      where: { sessionId },
      orderBy: [
        { createdAt: "desc" },
        { id: "desc" },
      ],
      take: limit + 1,
      ...(typeof rawCursor === "string"
        ? {
            cursor: { id: rawCursor },
            skip: 1,
          }
        : {}),
      select: {
        id: true,
        emotion: true,
        state: true,
        context: true,
        intensity: true,
        message: true,
        safetyLevel: true,
        createdAt: true,
      },
    });

    const hasMore = rows.length > limit;
    const items = hasMore ? rows.slice(0, limit) : rows;
    const nextCursor = hasMore
      ? items[items.length - 1]?.id ?? null
      : null;

    return res.status(200).json({
      status: "ok",
      items: items.map((item) => ({
        ...item,
        message: decryptMessage(item.message, sessionId),
      })),
      pagination: {
        limit,
        hasMore,
        nextCursor,
      },
    });
  } catch (error) {
    console.error("Failed to retrieve mood history:", error);

    return res.status(500).json({
      status: "error",
      message: "Failed to retrieve mood history.",
    });
  }
}
