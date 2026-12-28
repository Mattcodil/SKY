import test from "node:test";
import assert from "node:assert/strict";
import { runSafetyPipeline } from "./safety.pipeline";

const session = (elevatedStreak = 0) => ({
  monitoringMode: "NORMAL" as const,
  elevatedStreak,
  lastDecision: null,
});

test("the default intensity alone is not a warning", () => {
  assert.equal(runSafetyPipeline("", 3, session()).decision, "NORMAL");
});

test("high intensity or worried wording is elevated", () => {
  assert.equal(runSafetyPipeline("", 4, session()).decision, "ELEVATED");
  assert.equal(runSafetyPipeline("حالم بده", 1, session()).decision, "ELEVATED");
});

test("repeated elevated results never stop suggestions", () => {
  const result = runSafetyPipeline("", 5, session(10));

  assert.equal(result.decision, "ELEVATED");
  assert.equal(result.actions.automatedCycleStopped, false);
});
