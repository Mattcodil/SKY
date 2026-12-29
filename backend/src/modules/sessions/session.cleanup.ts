import type { PrismaClient } from "@prisma/client";
import { SESSION_TTL_MS } from "./session.config";

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * A session is purged only when it is expired AND has been idle for the full
 * TTL. The second condition protects rows created with the old 24h expiry.
 */
export const expiredSessionFilter = (now: Date) => ({
  expiresAt: { lte: now },
  lastSeenAt: { lte: new Date(now.getTime() - SESSION_TTL_MS) },
});

/** Permanently delete idle sessions, their check-ins, feedback and stories. */
export const purgeExpiredSessions = async (
  prisma: PrismaClient,
  now = new Date()
): Promise<number> => {
  const session = expiredSessionFilter(now);

  // Stories first: their relation is SetNull, so they would be orphaned.
  const [, sessions] = await prisma.$transaction([
    prisma.story.deleteMany({ where: { session: { is: session } } }),
    prisma.anonymousSession.deleteMany({ where: session }),
  ]);

  return sessions.count;
};

/** Run once at startup, then daily. A failure never stops the server. */
export const scheduleSessionCleanup = (prisma: PrismaClient): void => {
  const run = async () => {
    try {
      const count = await purgeExpiredSessions(prisma);
      if (count > 0) console.log(`Deleted ${count} expired session(s).`);
    } catch (error) {
      console.error("Expired session cleanup failed:", error);
    }
  };

  void run();
  setInterval(run, DAY_MS).unref();
};
