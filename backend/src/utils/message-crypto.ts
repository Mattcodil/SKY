/**
 * Encryption at rest for what users write about their feelings.
 *
 * AES-256-GCM with a key that lives only in the server environment. The
 * session id is authenticated too, so a stored value cannot be copied into
 * another user's history. Losing the key makes old messages unreadable.
 */
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

const PREFIX = "enc:v1:";
const IV_BYTES = 12;
const TAG_BYTES = 16;

const getKey = (): Buffer => {
  const hex = process.env.DATA_ENCRYPTION_KEY ?? "";

  if (!/^[0-9a-f]{64}$/i.test(hex)) {
    throw new Error(
      "DATA_ENCRYPTION_KEY must be 64 hex characters (see .env.example)"
    );
  }

  return Buffer.from(hex, "hex");
};

/** Call at startup so a missing key fails loudly, not on a user's request. */
export const assertEncryptionKey = (): void => {
  getKey();
};

export const isEncrypted = (value: string): boolean =>
  value.startsWith(PREFIX);

export const encryptMessage = (text: string, sessionId: string): string => {
  const iv = randomBytes(IV_BYTES);
  const cipher = createCipheriv("aes-256-gcm", getKey(), iv);
  cipher.setAAD(Buffer.from(sessionId));

  const data = Buffer.concat([cipher.update(text, "utf8"), cipher.final()]);

  return PREFIX + Buffer.concat([iv, cipher.getAuthTag(), data]).toString("base64");
};

/**
 * Rows written before encryption are returned as they are. A value that
 * cannot be decrypted (wrong key, damaged data) becomes null so the rest of
 * the history still loads.
 */
export const decryptMessage = (
  value: string | null,
  sessionId: string
): string | null => {
  if (value === null || !isEncrypted(value)) return value;

  const key = getKey();

  try {
    const raw = Buffer.from(value.slice(PREFIX.length), "base64");
    const decipher = createDecipheriv(
      "aes-256-gcm",
      key,
      raw.subarray(0, IV_BYTES),
      { authTagLength: TAG_BYTES }
    );
    decipher.setAAD(Buffer.from(sessionId));
    decipher.setAuthTag(raw.subarray(IV_BYTES, IV_BYTES + TAG_BYTES));

    return Buffer.concat([
      decipher.update(raw.subarray(IV_BYTES + TAG_BYTES)),
      decipher.final(),
    ]).toString("utf8");
  } catch {
    console.error("Could not decrypt a stored message");
    return null;
  }
};
