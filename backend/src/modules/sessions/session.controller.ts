import { Request, Response } from "express";
import { prisma } from "../../config/prisma";
import { SESSION_TTL_MS } from "./session.config";

export const createAnonymousSession = async (
  _req: Request,
  res: Response
) => {
  try {
    const session =
      await prisma.anonymousSession.create({
        data: {
          expiresAt: new Date(
            Date.now() + SESSION_TTL_MS
          ),
        },
      });

    return res.status(201).json({
      status: "ok",
      sessionId: session.id,
      expiresAt: session.expiresAt,
    });
  } catch (error) {
    console.error(
      "Create session error:",
      error
    );

    throw error;
  }
};