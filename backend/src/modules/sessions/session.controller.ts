import { Request, Response } from "express";
import { prisma } from "../../config/prisma";

export const createAnonymousSession = async (
  _req: Request,
  res: Response
) => {
  try {
    const session =
      await prisma.anonymousSession.create({
        data: {
          expiresAt: new Date(
            Date.now() + 1000 * 60 * 60 * 24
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