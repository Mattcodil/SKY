import assert from "node:assert/strict";
import { test } from "node:test";
import { expiredSessionFilter } from "./session.cleanup";

test("only sessions expired and idle for 180 days are purged", () => {
  const now = new Date("2026-12-29T00:00:00Z");
  const filter = expiredSessionFilter(now);

  assert.equal(filter.expiresAt.lte.getTime(), now.getTime());
  assert.equal(
    filter.lastSeenAt.lte.getTime(),
    now.getTime() - 180 * 24 * 60 * 60 * 1000
  );
});
