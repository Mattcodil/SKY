/**
 * One-off: encrypt check-in messages saved before encryption existed.
 * Safe to run again. Back up the database and the key first.
 *
 * Run:  npm run encrypt:messages
 */
import { prisma } from "../src/config/prisma";
import { encryptMessage, isEncrypted } from "../src/utils/message-crypto";

async function main() {
  const rows = await prisma.moodCheckIn.findMany({
    where: { message: { not: null } },
    select: { id: true, sessionId: true, message: true },
  });

  let done = 0;

  for (const row of rows) {
    if (row.message === null || isEncrypted(row.message)) continue;

    await prisma.moodCheckIn.update({
      where: { id: row.id },
      data: { message: encryptMessage(row.message, row.sessionId) },
    });
    done += 1;
  }

  console.log(`Encrypted ${done} of ${rows.length} messages.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
