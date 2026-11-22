import { Router } from "express";
import { prisma } from "../../config/prisma";

const router = Router();

/**
 * POST /api/content/:id/feedback
 * body: { sessionId: string, helpful: boolean }
 *
 * Stores whether a recommendation helped. One answer per session per
 * content item; sending again updates the answer.
 */
router.post("/:id/feedback", async (req, res) => {
  const { id } = req.params;
  const { sessionId, helpful } = req.body ?? {};

  if (
    typeof sessionId !== "string" ||
    !sessionId.trim() ||
    typeof helpful !== "boolean"
  ) {
    return res.status(400).json({
      status: "error",
      message: "sessionId (string) و helpful (boolean) الزامی است.",
    });
  }

  try {
    const [session, content] = await Promise.all([
      prisma.anonymousSession.findUnique({
        where: { id: sessionId },
        select: { id: true },
      }),
      prisma.content.findUnique({
        where: { id },
        select: { id: true },
      }),
    ]);

    if (!session || !content) {
      return res.status(404).json({
        status: "error",
        message: "سشن یا محتوا پیدا نشد.",
      });
    }

    await prisma.contentFeedback.upsert({
      where: {
        sessionId_contentId: { sessionId, contentId: id },
      },
      create: { sessionId, contentId: id, helpful },
      update: { helpful },
    });

    return res.json({ status: "success" });
  } catch (error) {
    console.error("Content feedback error:", error);

    return res.status(500).json({
      status: "error",
      message: "خطا در ثبت بازخورد.",
    });
  }
});

export default router;
