"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAnonymousSession = void 0;
const prisma_1 = require("../../config/prisma");
const createAnonymousSession = async (_req, res) => {
    try {
        const session = await prisma_1.prisma.anonymousSession.create({
            data: {
                expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24),
            },
        });
        return res.status(201).json({
            status: "ok",
            sessionId: session.id,
            expiresAt: session.expiresAt,
        });
    }
    catch (error) {
        console.error("Create session error:", error);
        throw error;
    }
};
exports.createAnonymousSession = createAnonymousSession;
