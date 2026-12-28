import { Router } from "express";
import { prisma } from "../../../config/prisma";
import { StoryStatus } from "@prisma/client";

const router = Router();

/*
 * GET /stories
 * فقط Storyهای منتشرشده را برای کاربران برمی‌گرداند.
 */
router.get("/", async (_req, res) => {
  try {
    const stories = await prisma.story.findMany({
      omit: { sessionId: true },
      where: {
        status: StoryStatus.PUBLISHED,
      },
      orderBy: {
        publishedAt: "desc",
      },
    });

    return res.json({
      status: "success",
      stories,
    });
  } catch (error) {
    console.error("Get stories error:", error);

    return res.status(500).json({
      status: "error",
      message: "خطا در دریافت تجربه‌ها.",
    });
  }
});

/*
 * POST /stories
 * ارسال تجربه جدید برای بررسی.
 */
router.post("/", async (req, res) => {
  try {
    const {
      text,
      identity,
      authorName,
      sessionId,
    } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        status: "error",
        message: "متن تجربه الزامی است.",
      });
    }

    // The session id lets "delete my data" find this story later.
    if (sessionId) {
      const session =
        typeof sessionId === "string"
          ? await prisma.anonymousSession.findUnique({
              where: { id: sessionId },
              select: { id: true },
            })
          : null;

      if (!session) {
        return res.status(404).json({
          status: "error",
          message: "سشن پیدا نشد.",
        });
      }
    }

    const story = await prisma.story.create({
      omit: { sessionId: true },
      data: {
        text: text.trim(),

        identity:
          identity === "named"
            ? "NAMED"
            : "ANONYMOUS",

        authorName:
          identity === "named"
            ? String(authorName ?? "").trim().slice(0, 40) || null
            : null,

        sessionId: sessionId || null,

        status: StoryStatus.PENDING_REVIEW,
      },
    });

    return res.status(201).json({
      status: "success",

      story: {
        id: story.id,
        text: story.text,
        identity: story.identity,
        authorName: story.authorName,
        status: story.status,
        createdAt: story.createdAt,
      },

      message: "تجربه برای بررسی ارسال شد.",
    });
  } catch (error) {
    console.error("Create story error:", error);

    return res.status(500).json({
      status: "error",
      message: "خطا در ارسال تجربه.",
    });
  }
});

export default router;