import "dotenv/config";
import app from "./app";
import { assertEncryptionKey } from "./utils/message-crypto";

assertEncryptionKey();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Sky server running on port ${PORT}`);
});
