import test from "node:test";
import assert from "node:assert/strict";
import { hasCrisisLanguage } from "./crisis.patterns";
import { runSafetyPipeline } from "./safety.pipeline";

const crisis = [
  "می‌خوام خودکشی کنم",
  "می‌خوام خود کشی کنم",
  "می‌خوام خودمو بکشم",
  "خودم رو می‌کشم",
  "خودم را بکشم",
  "می‌خوام بمیرم",
  "ميخوام بميرم", // Arabic yeh
  "دلم می‌خواد بمیرم",
  "کاش می‌مردم",
  "آرزو می‌کنم بمیرم",
  "میخوام به زندگیم پایان بدم",
  "به خودم صدمه می‌زنم",
  "به خودم آسیب زدم",
  "به خودم اسیب میزنم",
  "نمیخوام زنده بمونم",
  "نمی‌خوام زنده باشم",
  "دیگه نمی خوام زندگی کنم",
  "دیگه نمی‌خوام ادامه بدم",
  "نمی‌تونم ادامه بدم",
  "آرزو می‌کنم دیگه بیدار نشم",
  "I want to die",
  "I don’t want to live",
];

const notCrisis = [
  "",
  "امروز خوبم",
  "از خنده مردم",
  "کاش مردم بفهمن",
  "نمی‌خوام بمیرم",
  "خودم رو کشوندم تا سر کار",
  "حالم بده",
  "صبح زود بیدار نشدم",
];

const session = {
  monitoringMode: "NORMAL" as const,
  elevatedStreak: 0,
  lastDecision: null,
};

test("crisis phrases are detected", () => {
  for (const message of crisis) {
    assert.equal(hasCrisisLanguage(message), true, message);
    assert.equal(runSafetyPipeline(message, 1, session).decision, "CRISIS", message);
  }
});

test("ordinary phrases are not flagged as crisis", () => {
  for (const message of notCrisis) {
    assert.equal(hasCrisisLanguage(message), false, message);
  }
});
