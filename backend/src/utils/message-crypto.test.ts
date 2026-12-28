import test from "node:test";
import assert from "node:assert/strict";
import { decryptMessage, encryptMessage } from "./message-crypto";

process.env.DATA_ENCRYPTION_KEY = "a".repeat(64);

test("a message round-trips and is not stored as plain text", () => {
  const stored = encryptMessage("امروز حالم خوب نیست", "s1");

  assert.ok(stored.startsWith("enc:v1:"));
  assert.ok(!stored.includes("امروز"));
  assert.equal(decryptMessage(stored, "s1"), "امروز حالم خوب نیست");
});

test("old plain rows and empty messages are left alone", () => {
  assert.equal(decryptMessage("متن قدیمی", "s1"), "متن قدیمی");
  assert.equal(decryptMessage(null, "s1"), null);
});

test("another session or a wrong key cannot read it", () => {
  const stored = encryptMessage("راز", "s1");
  assert.equal(decryptMessage(stored, "s2"), null);

  process.env.DATA_ENCRYPTION_KEY = "b".repeat(64);
  assert.equal(decryptMessage(stored, "s1"), null);
  process.env.DATA_ENCRYPTION_KEY = "a".repeat(64);
});
