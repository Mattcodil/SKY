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

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Delete everything tied to an anonymous session: check-ins and content
 * feedback (cascade), plus stories the session shared. Idempotent.
 */
export const deleteAnonymousSession = async (
  req: Request,
  res: Response
) => {
  const id = req.params.id;

  if (typeof id !== "string" || !UUID_RE.test(id)) {
    return res.status(400).json({
      status: "error",
      message: "Invalid session id.",
    });
  }

  try {
    await prisma.$transaction([
      prisma.story.deleteMany({ where: { sessionId: id } }),
      prisma.anonymousSession.deleteMany({ where: { id } }),
    ]);

    return res.status(200).json({ status: "ok" });
  } catch (error) {
    console.error("Delete session error:", error);

    throw error;
  }
};
