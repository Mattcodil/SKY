"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = require("../../config/prisma");
const client_1 = require("@prisma/client");
const router = (0, express_1.Router)();
/**
 * GET /api/stories
 *
 * Only published stories are publicly visible.
 */
router.get("/", async (_req, res) => {
    try {
        const stories = await prisma_1.prisma.story.findMany({
            where: {
                status: client_1.StoryStatus.PUBLISHED,
            },
            orderBy: {
                publishedAt: "desc",
            },
        });
        return res.json({
            status: "success",
            stories,
        });
    }
    catch (error) {
        console.error("Public stories error:", error);
        return res.status(500).json({
            status: "error",
            message: "خطا در دریافت تجربه‌های منتشرشده.",
        });
    }
});
/**
 * POST /api/stories
 *
 * Creates a new story and puts it into moderation.
 */
router.post("/", async (req, res) => {
    try {
        const { text, identity, authorName, sessionId } = req.body;
        if (!text || !text.trim()) {
            return res.status(400).json({
                status: "error",
                message: "متن تجربه الزامی است.",
            });
        }
        const normalizedIdentity = identity === "named" ? "NAMED" : "ANONYMOUS";
        const story = await prisma_1.prisma.story.create({
            data: {
                text: text.trim(),
                identity: normalizedIdentity,
                authorName: normalizedIdentity === "NAMED"
                    ? authorName?.trim() || null
                    : null,
                sessionId: sessionId || null,
                status: client_1.StoryStatus.PENDING_REVIEW,
            },
        });
        return res.status(201).json({
            status: "success",
            story,
            message: "تجربه برای بررسی ارسال شد.",
        });
    }
    catch (error) {
        console.error("Create story error:", error);
        return res.status(500).json({
            status: "error",
            message: "خطا در ارسال تجربه.",
        });
    }
});
router.patch("/stories/:id/reject", async (req, res) => {
    try {
        const { id } = req.params;
        const story = await prisma_1.prisma.story.findUnique({
            where: {
                id,
            },
        });
        if (!story) {
            return res.status(404).json({
                status: "error",
                message: "تجربه پیدا نشد.",
            });
        }
        if (story.status !== client_1.StoryStatus.PENDING_REVIEW) {
            return res.status(409).json({
                status: "error",
                message: "فقط تجربه‌های در انتظار بررسی قابل رد شدن هستند.",
            });
        }
        const updatedStory = await prisma_1.prisma.story.update({
            where: {
                id,
            },
            data: {
                status: client_1.StoryStatus.REJECTED,
                reviewedAt: new Date(),
            },
        });
        return res.json({
            status: "success",
            story: updatedStory,
            message: "تجربه رد شد.",
        });
    }
    catch (error) {
        console.error("Admin reject story error:", error);
        return res.status(500).json({
            status: "error",
            message: "خطا در رد تجربه.",
        });
    }
});
router.patch("/stories/:id/approve", async (req, res) => {
    try {
        const { id } = req.params;
        const story = await prisma_1.prisma.story.findUnique({
            where: {
                id,
            },
        });
        if (!story) {
            return res.status(404).json({
                status: "error",
                message: "تجربه پیدا نشد.",
            });
        }
        if (story.status !== client_1.StoryStatus.PENDING_REVIEW) {
            return res.status(409).json({
                status: "error",
                message: "فقط تجربه‌های در انتظار بررسی قابل تأیید هستند.",
            });
        }
        const updatedStory = await prisma_1.prisma.story.update({
            where: {
                id,
            },
            data: {
                status: client_1.StoryStatus.PUBLISHED,
                reviewedAt: new Date(),
                publishedAt: new Date(),
            },
        });
        return res.json({
            status: "success",
            story: updatedStory,
            message: "تجربه منتشر شد.",
        });
    }
    catch (error) {
        console.error("Admin approve story error:", error);
        return res.status(500).json({
            status: "error",
            message: "خطا در انتشار تجربه.",
        });
    }
});
exports.default = router;
