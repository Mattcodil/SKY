"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = require("../../../config/prisma");
const client_1 = require("@prisma/client");
const router = (0, express_1.Router)();
/*
 * GET /stories
 * فقط Storyهای منتشرشده را برای کاربران برمی‌گرداند.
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
        const { text, identity, authorName, sessionId, } = req.body;
        if (!text || !text.trim()) {
            return res.status(400).json({
                status: "error",
                message: "متن تجربه الزامی است.",
            });
        }
        const story = await prisma_1.prisma.story.create({
            data: {
                text: text.trim(),
                identity: identity === "named"
                    ? "NAMED"
                    : "ANONYMOUS",
                authorName: identity === "named"
                    ? authorName?.trim() || null
                    : null,
                sessionId: sessionId || null,
                status: client_1.StoryStatus.PENDING_REVIEW,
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
    }
    catch (error) {
        console.error("Create story error:", error);
        return res.status(500).json({
            status: "error",
            message: "خطا در ارسال تجربه.",
        });
    }
});
exports.default = router;
