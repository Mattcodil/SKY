import "dotenv/config";
import app from "./app";
import { prisma } from "./config/prisma";
import { scheduleSessionCleanup } from "./modules/sessions/session.cleanup";
import { assertEncryptionKey } from "./utils/message-crypto";

assertEncryptionKey();
scheduleSessionCleanup(prisma);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Sky server running on port ${PORT}`);
});
